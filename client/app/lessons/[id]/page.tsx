"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getLesson, updateProgress } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import ReactMarkdown from "react-markdown";
import ReactPlayer from "react-player";
import Quiz from "@/components/Quiz";
import CodingProblem from "@/components/CodingProblem";

// Split markdown content into pages by headings
function splitContentIntoPages(content: string): string[] {
  // Split by major headings (## or ###)
  const sections = content
    .split(/(?=^##\s)/m)
    .filter((section) => section.trim());

  // If no sections found, split by double newlines as fallback
  if (sections.length <= 1) {
    const paragraphs = content.split(/\n\n+/).filter((p) => p.trim());
    // Group paragraphs into pages (roughly 3-4 paragraphs per page)
    const pages: string[] = [];
    let currentPage = "";

    paragraphs.forEach((para, index) => {
      currentPage += para + "\n\n";
      if ((index + 1) % 3 === 0 || index === paragraphs.length - 1) {
        pages.push(currentPage.trim());
        currentPage = "";
      }
    });

    return pages.length > 0 ? pages : [content];
  }

  return sections;
}

// Extract coding problems from markdown content
function extractCodingProblems(content: string): Array<{
  title: string;
  description: string;
  starterCode: string;
  solution: string;
  hints: string[];
  pageIndex?: number; // Track which page this problem appears on
}> {
  const problems: Array<{
    title: string;
    description: string;
    starterCode: string;
    solution: string;
    hints: string[];
    pageIndex?: number;
  }> = [];

  // Look for practice problem sections - handle both regular and escaped backticks
  // Try multiple patterns to catch the problem section
  console.log('🔍 Searching for coding problems in content, length:', content.length);
  console.log('🔍 Content contains "Practice Problem":', content.includes('Practice Problem'));
  console.log('🔍 Content contains "🎯":', content.includes('🎯'));
  
  // Try multiple regex patterns
  let problemRegex = /## 🎯 Practice Problem: (.+?)(?=\n##|$)/gs;
  let match = problemRegex.exec(content);
  
  // If first pattern doesn't work, try without emoji
  if (!match) {
    problemRegex = /## Practice Problem: (.+?)(?=\n##|$)/gs;
    match = problemRegex.exec(content);
  }
  
  // If still no match, try with different spacing
  if (!match) {
    problemRegex = /##\s*🎯\s*Practice Problem:?\s*(.+?)(?=\n##|$)/gs;
    match = problemRegex.exec(content);
  }

  while (match !== null) {
    const problemSection = match[1];
    console.log('🔍 Found problem section:', problemSection.substring(0, 200));
    
    // Extract title (first line after the emoji)
    const titleMatch = problemSection.match(/^(.+?)(?:\n|$)/);
    const title = titleMatch ? titleMatch[1].trim() : 'Practice Problem';

    // Extract description (between "Problem:" and "Requirements:")
    const descMatch = problemSection.match(/\*\*Problem:\*\*\s*(.+?)(?=\*\*Requirements:\*\*)/s);
    const description = descMatch ? descMatch[1].trim() : '';

    // Extract starter code - handle markdown code blocks (```) in the stored content
    // The content might have escaped backticks (\`\`\`) in the database
    let starterMatch = problemSection.match(/\*\*Starter Code:\*\*\s*(?:```|\\?`\\?`\\?`)(?:jsx|javascript|js|html|css|python)?\s*\n([\s\S]*?)(?:```|\\?`\\?`\\?`)/);
    if (!starterMatch) {
      // Try without language specifier
      starterMatch = problemSection.match(/\*\*Starter Code:\*\*\s*(?:```|\\?`\\?`\\?`)\s*\n([\s\S]*?)(?:```|\\?`\\?`\\?`)/);
    }
    const starterCode = starterMatch ? starterMatch[1].trim().replace(/\\`/g, '`').replace(/^```[a-z]*\n/, '').replace(/\n```$/, '') : '';

    // Extract solution - handle markdown code blocks
    let solutionMatch = problemSection.match(/\*\*Solution:\*\*\s*(?:```|\\?`\\?`\\?`)(?:jsx|javascript|js|html|css|python)?\s*\n([\s\S]*?)(?:```|\\?`\\?`\\?`)/);
    if (!solutionMatch) {
      solutionMatch = problemSection.match(/\*\*Solution:\*\*\s*(?:```|\\?`\\?`\\?`)\s*\n([\s\S]*?)(?:```|\\?`\\?`\\?`)/);
    }
    const solution = solutionMatch ? solutionMatch[1].trim().replace(/\\`/g, '`').replace(/^```[a-z]*\n/, '').replace(/\n```$/, '') : '';

    // Extract hints - improved parsing
    const hintsMatch = problemSection.match(/\*\*Hints:\*\*\s*([\s\S]*?)(?=\*\*Solution:\*\*)/);
    const hintsText = hintsMatch ? hintsMatch[1] : '';
    const hints = hintsText
      .split(/\n\s*\d+\.\s*/)
      .map(h => h.trim())
      .filter(h => h.length > 0 && !h.match(/^\*\*Hints:\*\*$/));

    console.log('✅ Extracted problem:', { title, hasDescription: !!description, hasStarterCode: !!starterCode, hasSolution: !!solution, hintsCount: hints.length });

    if (title && description) {
      problems.push({
        title,
        description,
        starterCode,
        solution,
        hints
      });
    }
    
    // Try to find next match
    match = problemRegex.exec(content);
  }
  
  console.log('🔍 Total problems extracted:', problems.length);

  return problems;
}

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [contentPages, setContentPages] = useState<string[]>([]);
  const [redirecting, setRedirecting] = useState(false);
  const [codingProblems, setCodingProblems] = useState<Array<{
    title: string;
    description: string;
    starterCode: string;
    solution: string;
    hints: string[];
  }>>([]);

  useEffect(() => {
    if (params.id) {
      if (user) {
        loadLesson();
      } else {
        router.replace("/login");
      }
    }
  }, [params.id, user]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (contentPages.length <= 1) return;

      if (e.key === "ArrowLeft" && currentPage > 0) {
        setCurrentPage((prev) => prev - 1);
      } else if (
        e.key === "ArrowRight" &&
        currentPage < contentPages.length - 1
      ) {
        setCurrentPage((prev) => prev + 1);
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentPage, contentPages.length]);

  const loadLesson = async () => {
    try {
      console.log("Loading lesson with ID:", params.id);
      const lessonData = await getLesson(params.id as string);
      console.log("Lesson data received:", lessonData);
      console.log("Questions in lesson data:", lessonData.questions);
      console.log("Number of questions:", lessonData.questions?.length || 0);
      setLesson(lessonData);
      setCompleted(lessonData.progress?.completed || false);

      // Split content into pages
      if (lessonData.content) {
        const pages = splitContentIntoPages(lessonData.content);
        setContentPages(pages);
        setCurrentPage(0);
        
        // Extract coding problems and determine which page they're on
        const problems = extractCodingProblems(lessonData.content);
        console.log('📝 Extracted coding problems:', problems);
        console.log('📝 Number of problems:', problems.length);
        console.log('📝 Total pages:', pages.length);
        
        const problemsWithPageIndex = problems.map(problem => {
          // Find which page contains this problem's title or the practice problem marker
          let pageIndex = -1;
          
          // Try to find the page that contains the problem
          for (let i = 0; i < pages.length; i++) {
            if (pages[i].includes(problem.title) || 
                pages[i].includes('🎯 Practice Problem') ||
                pages[i].includes('Practice Problem')) {
              pageIndex = i;
              break;
            }
          }
          
          // If not found, default to last page (ensure it's within bounds)
          if (pageIndex === -1 || pageIndex >= pages.length) {
            pageIndex = pages.length > 0 ? Math.max(0, pages.length - 1) : 0;
          }
          
          // Ensure pageIndex is always within valid bounds
          pageIndex = Math.max(0, Math.min(pageIndex, pages.length - 1));
          
          console.log(`📝 Problem "${problem.title}" assigned to page ${pageIndex} (total pages: ${pages.length}, valid range: 0-${pages.length - 1})`);
          return {
            ...problem,
            pageIndex: pageIndex
          };
        });
        setCodingProblems(problemsWithPageIndex);
      }
      setLoading(false);
    } catch (err: any) {
      console.error("Error loading lesson:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);

      // Handle 403 - Not enrolled or locked
      if (err.response?.status === 403) {
        // If not enrolled, show error message first, then redirect
        if (
          err.response?.data?.error === "Not enrolled in this course" &&
          err.response?.data?.courseId
        ) {
          console.log(
            "❌ Not enrolled - showing error and redirecting to course page:",
            err.response.data.courseId
          );
          setError("You need to enroll in this course first. Redirecting...");
          setRedirecting(true);
          // Use a longer delay to show the error message
          setTimeout(() => {
            router.replace(`/courses/${err.response.data.courseId}`);
          }, 2000);
          return;
        }

        // If locked, show error
        if (err.response?.data?.locked) {
          setError(
            "This lesson is locked. Please complete previous lessons first."
          );
          setLoading(false);
          return;
        }

        // Generic 403 error
        setError(
          err.response?.data?.error ||
            "You do not have permission to access this lesson."
        );
        setLoading(false);
        return;
      }

      // Handle 404 - lesson not found
      if (err.response?.status === 404) {
        setError(
          "Lesson not found. It may have been deleted or the link is incorrect."
        );
        setLoading(false);
        return;
      }

      // Handle 401 - authentication error
      if (err.response?.status === 401) {
        setError("Please log in to access this lesson.");
        setTimeout(() => {
          router.replace("/login");
        }, 2000);
        setLoading(false);
        return;
      }

      // Generic error
      setError(
        err.response?.data?.error || err.message || "Failed to load lesson"
      );
      setLoading(false);
    }
  };

  const handleComplete = async () => {
    try {
      await updateProgress(params.id as string, {
        completed: true,
        progress: 100,
      });
      setCompleted(true);
      // Redirect to course page after a delay
      setTimeout(() => {
        router.push(`/courses/${lesson.course.id}`);
      }, 2000);
    } catch (error) {
      console.error("Error updating progress:", error);
    }
  };

  if (loading || redirecting) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          {redirecting ? "Redirecting to course page..." : "Loading..."}
        </div>
      </div>
    );
  }

  if (error && !redirecting) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
        {error.includes("enroll") && (
          <div className="bg-blue-50 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-4">
            <p className="font-semibold mb-2">To access this lesson:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Go back to the course page</li>
              <li>Click the "Enroll in Course" button</li>
              <li>Then return to this lesson</li>
            </ol>
          </div>
        )}
        <button
          onClick={() => router.back()}
          className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Go Back to Course
        </button>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Lesson not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header Section */}
        <div className="mb-8">
          <button
            onClick={() => router.push(`/courses/${lesson.course.id}`)}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4 font-medium transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Course
          </button>
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-100">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {lesson.title}
                </h1>
                {lesson.description && (
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {lesson.description}
                  </p>
                )}
                {lesson.duration && (
                  <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{lesson.duration} minutes</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 relative min-h-[500px] border-2 border-gray-100">
          {lesson.videoUrl && currentPage === 0 && (
            <div className="mb-6">
              <ReactPlayer
                url={lesson.videoUrl}
                controls
                width="100%"
                className="rounded-lg overflow-hidden"
              />
            </div>
          )}

          <div className="prose prose-lg max-w-none mb-8 prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-blue-600 prose-strong:text-gray-900 prose-code:text-purple-600 prose-code:bg-purple-50 prose-code:px-2 prose-code:py-1 prose-code:rounded">
            {contentPages.length > 0 ? (
              <ReactMarkdown
                components={{
                  img: ({ node, ...props }: any) => (
                    <div className="my-8 rounded-xl overflow-hidden shadow-2xl">
                      <img
                        {...props}
                        src={props.src}
                        alt={props.alt || "Lesson image"}
                        className="w-full object-cover"
                        style={{ maxHeight: "500px", width: "100%" }}
                        loading="lazy"
                      />
                    </div>
                  ),
                  h2: ({ node, ...props }: any) => (
                    <h2
                      className="text-3xl font-bold text-gray-900 mt-8 mb-4 pb-2 border-b-2 border-blue-200"
                      {...props}
                    />
                  ),
                  h3: ({ node, ...props }: any) => (
                    <h3
                      className="text-2xl font-bold text-gray-800 mt-6 mb-3"
                      {...props}
                    />
                  ),
                  code: ({ node, ...props }: any) => (
                    <code
                      className="bg-purple-50 text-purple-700 px-2 py-1 rounded text-sm font-mono"
                      {...props}
                    />
                  ),
                  blockquote: ({ node, ...props }: any) => (
                    <blockquote
                      className="border-l-4 border-blue-400 pl-4 italic text-gray-600 bg-blue-50 py-2 rounded-r"
                      {...props}
                    />
                  ),
                }}
              >
                {contentPages[currentPage]}
              </ReactMarkdown>
            ) : (
              <ReactMarkdown
                components={{
                  img: ({ node, ...props }: any) => (
                    <div className="my-8 rounded-xl overflow-hidden shadow-2xl">
                      <img
                        {...props}
                        src={props.src}
                        alt={props.alt || "Lesson image"}
                        className="w-full object-cover"
                        style={{ maxHeight: "500px", width: "100%" }}
                        loading="lazy"
                      />
                    </div>
                  ),
                  h2: ({ node, ...props }: any) => (
                    <h2
                      className="text-3xl font-bold text-gray-900 mt-8 mb-4 pb-2 border-b-2 border-blue-200"
                      {...props}
                    />
                  ),
                  h3: ({ node, ...props }: any) => (
                    <h3
                      className="text-2xl font-bold text-gray-800 mt-6 mb-3"
                      {...props}
                    />
                  ),
                  code: ({ node, ...props }: any) => (
                    <code
                      className="bg-purple-50 text-purple-700 px-2 py-1 rounded text-sm font-mono"
                      {...props}
                    />
                  ),
                  blockquote: ({ node, ...props }: any) => (
                    <blockquote
                      className="border-l-4 border-blue-400 pl-4 italic text-gray-600 bg-blue-50 py-2 rounded-r"
                      {...props}
                    />
                  ),
                }}
              >
                {lesson.content}
              </ReactMarkdown>
            )}
          </div>

          {/* Coding Problems - Always show on last page, or on page where they appear */}
          {codingProblems.length > 0 && (
            <div className="mt-8 space-y-6">
              {codingProblems.map((problem, index) => {
                const isLastPage = currentPage === contentPages.length - 1;
                const lastPageIndex = contentPages.length > 0 ? contentPages.length - 1 : 0;
                
                // Show problem if:
                // 1. We're on the last page (always show coding problems on last page)
                // 2. OR pageIndex matches current page (with bounds checking)
                // 3. OR current page content includes problem markers
                const validPageIndex = problem.pageIndex !== undefined && 
                                     problem.pageIndex >= 0 && 
                                     problem.pageIndex < contentPages.length;
                
                const matchesPageIndex = validPageIndex && problem.pageIndex === currentPage;
                const problemOnLastPage = validPageIndex && problem.pageIndex === lastPageIndex;
                
                const pageContainsProblem = contentPages[currentPage]?.includes(problem.title) ||
                                          contentPages[currentPage]?.includes('🎯 Practice Problem') ||
                                          contentPages[currentPage]?.includes('Practice Problem');
                
                // Always show on last page, or if it matches the current page
                const shouldShow = isLastPage || matchesPageIndex || pageContainsProblem;
                
                console.log(`📝 Problem "${problem.title}" - shouldShow: ${shouldShow}, currentPage: ${currentPage}/${lastPageIndex}, pageIndex: ${problem.pageIndex}, isLastPage: ${isLastPage}, matchesPageIndex: ${matchesPageIndex}`);
                
                // Always show if we have a title and description
                if (shouldShow && problem.title && problem.description) {
                  return (
                    <CodingProblem
                      key={index}
                      title={problem.title}
                      description={problem.description}
                      starterCode={problem.starterCode || '// Your code here'}
                      solution={problem.solution}
                      hints={problem.hints}
                      language="jsx"
                    />
                  );
                }
                return null;
              })}
            </div>
          )}
          

          {/* Pagination Controls */}
          {contentPages.length > 1 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <button
                onClick={() => {
                  setCurrentPage((prev) => Math.max(0, prev - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={currentPage === 0}
                className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Previous
              </button>

              <div className="flex items-center gap-2">
                {contentPages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentPage(index);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`w-2 h-2 rounded-full transition ${
                      index === currentPage
                        ? "bg-primary-600 w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to page ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => {
                  setCurrentPage((prev) =>
                    Math.min(contentPages.length - 1, prev + 1)
                  );
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={currentPage === contentPages.length - 1}
                className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                Next
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Quiz Section - Only show on the last page */}
        {lesson.questions && lesson.questions.length > 0 && (contentPages.length === 0 || currentPage === contentPages.length - 1) && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border-2 border-gray-100">
            <Quiz
              questions={lesson.questions}
              onComplete={(score, total) => {
                console.log(`Quiz completed: ${score}/${total}`);
              }}
            />
          </div>
        )}

        {/* Action Buttons */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100 mt-6">
          <div className="flex justify-between items-center">
            <button
              onClick={() => router.push(`/courses/${lesson.course.id}`)}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all font-semibold"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Course
            </button>

            {!completed ? (
              <button
                onClick={handleComplete}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Mark as Complete
              </button>
            ) : (
              <div className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 rounded-xl border-2 border-green-300 font-semibold">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Lesson Completed!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
