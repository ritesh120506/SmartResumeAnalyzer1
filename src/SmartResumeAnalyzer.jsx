import React, { useState } from 'react';
import { Upload, FileText, Sparkles, TrendingUp, AlertCircle, CheckCircle, Award, Briefcase, GraduationCap, Code, FileCheck } from 'lucide-react';

const SmartResumeAnalyzer = () => {
  const [page, setPage] = useState('home');
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadedFileName(file.name);
    const reader = new FileReader();
    
    reader.onload = async (event) => {
      let text = event.target.result;
      
      if (file.type === 'application/pdf') {
        setResumeText('');
        alert('Please copy and paste your resume content from the PDF into the text box below.');
      } else {
        setResumeText(text);
      }
    };

    reader.readAsText(file);
  };

  // AI-powered analysis using rule-based approach + keyword extraction
  const analyzeResumeLocal = (resumeText, jobDescription) => {
    const text = resumeText.toLowerCase();
    const jobDesc = jobDescription.toLowerCase();
    
    // Extract skills
    const technicalKeywords = ['python', 'javascript', 'java', 'react', 'node', 'aws', 'docker', 'kubernetes', 'sql', 'mongodb', 'git', 'agile', 'api', 'html', 'css', 'typescript', 'angular', 'vue', 'django', 'flask', 'spring', 'machine learning', 'ai', 'data analysis', 'tensorflow', 'pytorch'];
    const softSkills = ['leadership', 'communication', 'teamwork', 'problem solving', 'analytical', 'creative', 'management', 'collaboration', 'presentation', 'organizational', 'time management', 'adaptability'];
    
    const extractedTechnical = technicalKeywords.filter(skill => text.includes(skill));
    const extractedSoft = softSkills.filter(skill => text.includes(skill));
    
    // Calculate scores
    const hasContact = text.includes('@') || text.includes('phone') || text.includes('email');
    const hasExperience = text.includes('experience') || text.includes('work history') || text.includes('employment');
    const hasEducation = text.includes('education') || text.includes('degree') || text.includes('university');
    const hasSkills = text.includes('skills') || extractedTechnical.length > 0;
    const hasSummary = text.includes('summary') || text.includes('objective') || text.includes('profile');
    
    const hasMetrics = /\d+%|\d+\+|increased|decreased|improved|reduced/i.test(resumeText);
    const hasActionVerbs = /led|managed|developed|created|implemented|designed|built|achieved/i.test(resumeText);
    
    // Calculate overall score
    let overallScore = 50;
    if (hasContact) overallScore += 5;
    if (hasExperience) overallScore += 10;
    if (hasEducation) overallScore += 5;
    if (hasSkills) overallScore += 10;
    if (hasSummary) overallScore += 5;
    if (hasMetrics) overallScore += 10;
    if (hasActionVerbs) overallScore += 5;
    if (extractedTechnical.length > 3) overallScore += 5;
    if (extractedSoft.length > 2) overallScore += 5;
    
    // ATS Score
    let atsScore = 60;
    if (hasContact) atsScore += 8;
    if (text.includes('work experience') || text.includes('professional experience')) atsScore += 10;
    if (text.includes('education')) atsScore += 8;
    if (text.includes('skills')) atsScore += 10;
    if (!text.includes('|') && !text.includes('→')) atsScore += 4; // No special characters
    
    // Job Match Score
    let jobMatchScore = 65;
    if (jobDescription) {
      const jobKeywords = jobDesc.split(/\s+/).filter(word => word.length > 4);
      const matches = jobKeywords.filter(keyword => text.includes(keyword));
      jobMatchScore = Math.min(95, 50 + (matches.length * 3));
    }
    
    // Identify strengths and weaknesses
    const strengths = [];
    const weaknesses = [];
    
    if (extractedTechnical.length > 3) strengths.push(`Strong technical skill set with ${extractedTechnical.length} relevant technologies`);
    if (hasMetrics) strengths.push('Uses quantifiable achievements and metrics to demonstrate impact');
    if (hasActionVerbs) strengths.push('Employs strong action verbs to describe responsibilities');
    if (hasSummary) strengths.push('Includes a professional summary/objective statement');
    
    if (!hasMetrics) weaknesses.push('Lacks quantifiable metrics and measurable results');
    if (!hasActionVerbs) weaknesses.push('Could use more powerful action verbs to start bullet points');
    if (extractedTechnical.length < 3) weaknesses.push('Limited technical skills listed - consider adding more relevant technologies');
    if (resumeText.length < 300) weaknesses.push('Resume appears too brief - consider expanding on your experience');
    if (!hasSummary) weaknesses.push('Missing professional summary section to introduce your profile');
    
    // Extract missing keywords from job description
    const missingKeywords = [];
    if (jobDescription) {
      const jobTechKeywords = technicalKeywords.filter(skill => jobDesc.includes(skill) && !text.includes(skill));
      missingKeywords.push(...jobTechKeywords.slice(0, 5));
    }
    
    // Generate improvements
    const improvements = [
      'Add quantifiable metrics to your bullet points (e.g., "Increased sales by 35%" instead of "Increased sales")',
      'Start each bullet point with a strong action verb (Led, Developed, Implemented, Achieved)',
      'Include a professional summary at the top highlighting your key qualifications',
      'Ensure consistent formatting throughout (fonts, spacing, bullet styles)',
      'Add relevant technical skills that match the job requirements'
    ];
    
    if (jobMatchScore < 70 && jobDescription) {
      improvements.unshift('Tailor your resume to include more keywords from the job description');
    }
    
    return {
      overallScore: Math.min(100, overallScore),
      atsScore: Math.min(100, atsScore),
      jobMatchScore: Math.min(100, jobMatchScore),
      strengths: strengths.length > 0 ? strengths : ['Professional presentation', 'Clear structure', 'Relevant content'],
      weaknesses: weaknesses.length > 0 ? weaknesses : ['Consider adding more specific examples', 'Could benefit from more detail'],
      sections: {
        summary: {
          score: hasSummary ? 85 : 45,
          feedback: hasSummary 
            ? 'Your professional summary provides a good overview of your qualifications. Consider making it more specific to the target role.'
            : 'Add a professional summary section (3-4 sentences) at the top of your resume highlighting your key qualifications, years of experience, and career goals.',
          rewritten: 'Results-driven professional with proven expertise in [your field]. Skilled in [key skill 1], [key skill 2], and [key skill 3]. Track record of delivering measurable results and driving organizational success.'
        },
        experience: {
          score: hasExperience ? (hasMetrics && hasActionVerbs ? 85 : 70) : 40,
          feedback: hasExperience
            ? (hasMetrics ? 'Your experience section demonstrates impact through metrics. Excellent!' : 'Your experience section would benefit from adding quantifiable achievements and metrics.')
            : 'Add a detailed work experience section with job titles, companies, dates, and accomplishments.',
          rewritten: '• Led cross-functional team of 8 members to deliver project 2 weeks ahead of schedule\n• Implemented new system that increased efficiency by 40% and reduced costs by $50K annually\n• Developed 15+ features that improved user satisfaction scores from 3.2 to 4.5 out of 5'
        },
        skills: {
          score: hasSkills ? 75 : 40,
          feedback: hasSkills
            ? `Good skills section with ${extractedTechnical.length + extractedSoft.length} identified skills. Consider organizing them into categories.`
            : 'Add a dedicated skills section listing both technical and soft skills relevant to your target role.',
          rewritten: `Technical Skills: ${extractedTechnical.join(', ') || 'List your technical skills here'}\nSoft Skills: ${extractedSoft.join(', ') || 'Leadership, Communication, Problem Solving, Team Collaboration'}`
        },
        education: {
          score: hasEducation ? 90 : 50,
          feedback: hasEducation
            ? 'Education section is present. Ensure it includes degree, institution, and graduation date.'
            : 'Add your educational background including degree type, major, institution, and graduation date.'
        },
        formatting: {
          score: 72,
          issues: [
            'Ensure consistent font usage throughout (recommended: Arial, Calibri, or Times New Roman)',
            'Use bullet points for easy scanning by ATS systems',
            'Keep resume to 1-2 pages maximum',
            'Avoid using tables, text boxes, or columns that may confuse ATS parsers'
          ]
        },
        atsIssues: [
          'Use standard section headers: "Work Experience", "Education", "Skills"',
          'Avoid graphics, logos, or images that ATS cannot read',
          'Save as .docx or .pdf (not scanned images)',
          'Do not use headers/footers for important information'
        ]
      },
      extractedSkills: {
        technical: extractedTechnical.length > 0 ? extractedTechnical : ['Add your technical skills'],
        soft: extractedSoft.length > 0 ? extractedSoft : ['Leadership', 'Communication', 'Problem Solving', 'Teamwork']
      },
      missingKeywords: missingKeywords.length > 0 ? missingKeywords : [],
      improvements: improvements
    };
  };

  const analyzeResume = async () => {
    if (!resumeText.trim()) {
      alert('Please paste your resume content in the text area below');
      return;
    }

    setIsAnalyzing(true);

    // Simulate processing delay for better UX
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const results = analyzeResumeLocal(resumeText, jobDescription);
      setAnalysisResults(results);
      setPage('results');
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Analysis failed: ' + error.message + '. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const ScoreCircle = ({ score, label }) => (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="transform -rotate-90 w-24 h-24">
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke={score >= 70 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444'}
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 40}`}
            strokeDashoffset={`${2 * Math.PI * 40 * (1 - score / 100)}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold">{score}</span>
        </div>
      </div>
      <span className="text-sm text-gray-600 mt-2 text-center">{label}</span>
    </div>
  );

  if (page === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center">
              <Sparkles className="w-8 h-8 text-indigo-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-800">SmartResume Analyzer</h1>
            </div>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              SmartResume Analyzer
            </h2>
            <p className="text-xl text-gray-600">
              AI-powered resume analysis, ATS scoring, and job-matching insights
            </p>
            <div className="mt-4 inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm">
              <CheckCircle className="w-4 h-4 mr-2" />
              100% Free • Works Offline • No API Key Required
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="space-y-6">
              <div>
                <label className="flex items-center text-lg font-semibold text-gray-700 mb-3">
                  <Upload className="w-5 h-5 mr-2" />
                  Upload Resume (Optional - Text files work best)
                </label>
                <input
                  type="file"
                  accept=".txt,.doc,.docx,.pdf"
                  onChange={handleFileUpload}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-400 transition cursor-pointer"
                />
                {uploadedFileName && (
                  <p className="text-sm text-green-600 mt-2 flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    File selected: {uploadedFileName}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center text-lg font-semibold text-gray-700 mb-3">
                  <FileText className="w-5 h-5 mr-2" />
                  Paste Your Resume Content Here *
                </label>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your complete resume text here...

Example:
John Doe
Software Engineer
john.doe@email.com | (555) 123-4567

PROFESSIONAL SUMMARY
Experienced software engineer with 5+ years...

WORK EXPERIENCE
Senior Developer at Tech Corp (2020-Present)
• Led team of 5 developers to deliver project 2 weeks ahead of schedule
• Increased system performance by 40% through optimization
• Developed 15+ features that improved user satisfaction by 25%

SKILLS
Technical: Python, JavaScript, React, Node.js, AWS, Docker
Soft Skills: Leadership, Communication, Problem Solving

EDUCATION
Bachelor of Science in Computer Science
State University, 2018"
                  className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none resize-none font-mono text-sm"
                />
                <p className="text-xs text-gray-500 mt-2">
                  💡 Tip: Copy your entire resume and paste it here for best results
                </p>
              </div>

              <div>
                <label className="flex items-center text-lg font-semibold text-gray-700 mb-3">
                  <Briefcase className="w-5 h-5 mr-2" />
                  Job Description (Optional)
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description to get tailored matching insights...

Example:
We're looking for a Senior Software Engineer with 5+ years experience in:
- React and Node.js development
- Cloud platforms (AWS/Azure)
- Team leadership
- Agile methodologies"
                  className="w-full h-32 p-4 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none resize-none"
                />
              </div>

              <button
                onClick={analyzeResume}
                disabled={isAnalyzing || !resumeText.trim()}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-6 rounded-lg transition flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Analyzing Your Resume...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Analyze Resume
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <footer className="bg-white border-t mt-16">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-center space-x-8 text-sm text-gray-600">
              <a href="#" className="hover:text-indigo-600">Contact</a>
              <a href="#" className="hover:text-indigo-600">Privacy</a>
              <a href="#" className="hover:text-indigo-600">Terms</a>
              <span>Powered by AI</span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  if (page === 'results' && analysisResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <Sparkles className="w-8 h-8 text-indigo-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-800">SmartResume Analyzer</h1>
            </div>
            <button
              onClick={() => {
                setPage('home');
                setResumeText('');
                setJobDescription('');
                setUploadedFileName('');
                setAnalysisResults(null);
              }}
              className="px-4 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
            >
              ← New Analysis
            </button>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Award className="w-8 h-8 text-indigo-600 mr-3" />
              Analysis Results
            </h2>

            <div className="grid grid-cols-3 gap-8 mb-8">
              <ScoreCircle score={analysisResults.overallScore} label="Overall Score" />
              <ScoreCircle score={analysisResults.atsScore} label="ATS Compatibility" />
              <ScoreCircle score={analysisResults.jobMatchScore} label="Job Match" />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Strengths
                </h3>
                <ul className="space-y-2">
                  {analysisResults.strengths.map((strength, i) => (
                    <li key={i} className="text-green-700 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-amber-800 mb-3 flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  Areas for Improvement
                </h3>
                <ul className="space-y-2">
                  {analysisResults.weaknesses.map((weakness, i) => (
                    <li key={i} className="text-amber-700 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <FileCheck className="w-7 h-7 text-indigo-600 mr-3" />
              Section-by-Section Evaluation
            </h2>

            <div className="space-y-6">
              {Object.entries(analysisResults.sections).map(([section, data]) => (
                <div key={section} className="border-l-4 border-indigo-500 pl-6 py-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-gray-800 capitalize">
                      {section === 'atsIssues' ? 'ATS Issues' : section}
                    </h3>
                    {data.score !== undefined && (
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        data.score >= 70 ? 'bg-green-100 text-green-800' :
                        data.score >= 50 ? 'bg-amber-100 text-amber-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        Score: {data.score}/100
                      </span>
                    )}
                  </div>

                  {data.feedback && (
                    <p className="text-gray-700 mb-3">{data.feedback}</p>
                  )}

                  {data.rewritten && (
                    <div className="bg-indigo-50 rounded-lg p-4 mt-3">
                      <p className="text-sm font-semibold text-indigo-800 mb-2">✨ Improved Version:</p>
                      <p className="text-gray-800 whitespace-pre-wrap">{data.rewritten}</p>
                    </div>
                  )}

                  {data.issues && (
                    <div className="mt-3">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Issues Found:</p>
                      <ul className="space-y-1">
                        {data.issues.map((issue, i) => (
                          <li key={i} className="text-gray-600 text-sm flex items-start">
                            <span className="mr-2">•</span>
                            <span>{issue}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {Array.isArray(data) && (
                    <ul className="space-y-1">
                      {data.map((item, i) => (
                        <li key={i} className="text-gray-600 flex items-start">
                          <span className="mr-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Code className="w-7 h-7 text-indigo-600 mr-3" />
              Skills Analysis
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {analysisResults.extractedSkills.technical.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {analysisResults.extractedSkills.soft.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {analysisResults.missingKeywords.length > 0 && (
              <div className="bg-red-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-red-800 mb-3">Missing Keywords (from Job Description)</h3>
                <div className="flex flex-wrap gap-2">
                  {analysisResults.missingKeywords.map((keyword, i) => (
                    <span key={i} className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="w-7 h-7 text-indigo-600 mr-3" />
              Recommended Improvements
            </h2>

            <ul className="space-y-3">
              {analysisResults.improvements.map((improvement, i) => (
                <li key={i} className="flex items-start bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg">
                  <span className="flex-shrink-0 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                    {i + 1}
                  </span>
                  <span className="text-gray-800">{improvement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="bg-white border-t mt-16">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-center space-x-8 text-sm text-gray-600">
              <a href="#" className="hover:text-indigo-600">Contact</a>
              <a href="#" className="hover:text-indigo-600">Privacy</a>
              <a href="#" className="hover:text-indigo-600">Terms</a>
              <span>Powered by AI</span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return null;
};

export default SmartResumeAnalyzer;