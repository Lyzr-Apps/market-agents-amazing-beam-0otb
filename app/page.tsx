'use client'

import React, { useState, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import parseLLMJson from '@/lib/jsonParser'
import Sidebar from './sections/Sidebar'
import Dashboard from './sections/Dashboard'
import ContentBriefModal from './sections/ContentBriefModal'
import ContentReview from './sections/ContentReview'
import GraphicsStudio from './sections/GraphicsStudio'

// --- Types ---
type AppScreen = 'dashboard' | 'content-review' | 'graphics-studio'

interface ContentBrief {
  topic: string
  keywords: string[]
  contentType: string
  audience: string
  tone: string
}

interface GraphicResult {
  imageUrl: string
  name: string
  format: string
  description: string
  rationale: string
  styleElements: string[]
  usageRecommendations: string
}

interface ContentProject {
  id: string
  topic: string
  keywords: string[]
  contentType: string
  audience: string
  tone: string
  status: 'draft' | 'in-review' | 'complete'
  createdAt: string
  research?: any
  seo?: any
  content?: any
  graphics?: GraphicResult[]
}

// --- Agent IDs ---
const MANAGER_AGENT_ID = '69a296e23ce1cadc5d8c9929'
const GRAPHIC_AGENT_ID = '69a296f1ad98307a3fb27988'

// --- Theme ---
const THEME_VARS = {
  '--background': '30 40% 98%',
  '--foreground': '20 40% 10%',
  '--card': '30 40% 96%',
  '--primary': '24 95% 53%',
  '--primary-foreground': '30 40% 98%',
  '--secondary': '30 35% 92%',
  '--accent': '12 80% 50%',
  '--muted': '30 30% 90%',
  '--muted-foreground': '20 25% 45%',
  '--border': '30 35% 88%',
  '--ring': '24 95% 53%',
  '--destructive': '0 84% 60%',
} as React.CSSProperties

// --- Parse manager response ---
function parseManagerResponse(result: any) {
  if (!result?.success) return null

  let data = result?.response?.result
  if (typeof data === 'string') {
    data = parseLLMJson(data)
  }

  if (data && typeof data === 'object') {
    if (data.research && data.seo && data.content) return data
    if (data.result) {
      let inner = data.result
      if (typeof inner === 'string') inner = parseLLMJson(inner)
      if (inner?.research && inner?.seo && inner?.content) return inner
    }
  }

  const parsed = parseLLMJson(result?.response)
  if (parsed?.research && parsed?.seo && parsed?.content) return parsed

  return data
}

// --- ErrorBoundary ---
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center" style={{ background: 'hsl(30 40% 98%)', color: 'hsl(20 40% 10%)' }}>
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-sm mb-4" style={{ color: 'hsl(20 25% 45%)' }}>{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// --- Page ---
export default function Page() {
  const [activeScreen, setActiveScreen] = useState<AppScreen>('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showSampleData, setShowSampleData] = useState(false)

  const [showBriefModal, setShowBriefModal] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationStep, setGenerationStep] = useState('')

  const [projects, setProjects] = useState<ContentProject[]>([])
  const [currentProject, setCurrentProject] = useState<ContentProject | null>(null)

  const [graphics, setGraphics] = useState<GraphicResult[]>([])
  const [isGeneratingGraphics, setIsGeneratingGraphics] = useState(false)

  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerateContent = useCallback(async (brief: ContentBrief) => {
    setIsGenerating(true)
    setGenerationStep('Researching topic...')
    setError(null)
    setActiveAgentId(MANAGER_AGENT_ID)

    const message = `Create a comprehensive content package for the following brief:
Topic: ${brief.topic}
Target Keywords: ${brief.keywords.join(', ')}
Content Type: ${brief.contentType}
Target Audience: ${brief.audience}
Tone: ${brief.tone}

Please research the topic, analyze SEO opportunities, and write optimized content.`

    const stepTimer1 = setTimeout(() => setGenerationStep('Analyzing SEO...'), 10000)
    const stepTimer2 = setTimeout(() => setGenerationStep('Writing content...'), 20000)

    try {
      const result = await callAIAgent(message, MANAGER_AGENT_ID)
      clearTimeout(stepTimer1)
      clearTimeout(stepTimer2)

      if (result.success) {
        const parsed = parseManagerResponse(result)
        const now = new Date()
        const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
        const project: ContentProject = {
          id: `project-${now.getTime()}`,
          topic: brief.topic,
          keywords: brief.keywords,
          contentType: brief.contentType,
          audience: brief.audience,
          tone: brief.tone,
          status: 'in-review',
          createdAt: dateStr,
          research: parsed?.research ?? null,
          seo: parsed?.seo ?? null,
          content: parsed?.content ?? null,
          graphics: [],
        }
        setCurrentProject(project)
        setProjects((prev) => [project, ...prev])
        setShowBriefModal(false)
        setGraphics([])
        setActiveScreen('content-review')
      } else {
        setError(result.error ?? 'Failed to generate content')
      }
    } catch (err) {
      clearTimeout(stepTimer1)
      clearTimeout(stepTimer2)
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    }

    setIsGenerating(false)
    setActiveAgentId(null)
  }, [])

  const handleGenerateGraphics = useCallback(async (graphicType: string, styleNotes: string) => {
    if (!currentProject) return
    setIsGeneratingGraphics(true)
    setActiveAgentId(GRAPHIC_AGENT_ID)
    setError(null)

    const contentBody = currentProject?.content?.content_body ?? ''
    const message = `Generate a ${graphicType} graphic for the following content:
Title: ${currentProject?.content?.title ?? currentProject.topic}
Topic: ${currentProject.topic}
Style/Mood: ${styleNotes || 'Professional, modern, clean'}
Content Summary: ${contentBody.substring(0, 500)}

Create a professional, on-brand marketing graphic.`

    try {
      const result = await callAIAgent(message, GRAPHIC_AGENT_ID)

      if (result.success) {
        let graphicInfo = result?.response?.result
        if (typeof graphicInfo === 'string') {
          graphicInfo = parseLLMJson(graphicInfo)
        }

        const artifactFiles = Array.isArray(result?.module_outputs?.artifact_files)
          ? result.module_outputs!.artifact_files
          : []

        const newGraphic: GraphicResult = {
          imageUrl: artifactFiles?.[0]?.file_url ?? '',
          name: artifactFiles?.[0]?.name ?? `${graphicType}.png`,
          format: artifactFiles?.[0]?.format_type ?? 'png',
          description: graphicInfo?.graphic_description ?? '',
          rationale: graphicInfo?.design_rationale ?? '',
          styleElements: Array.isArray(graphicInfo?.style_elements) ? graphicInfo.style_elements : [],
          usageRecommendations: graphicInfo?.usage_recommendations ?? '',
        }

        setGraphics((prev) => [newGraphic, ...prev])
        setCurrentProject((prev) => prev ? { ...prev, graphics: [newGraphic, ...(Array.isArray(prev.graphics) ? prev.graphics : [])] } : prev)
      } else {
        setError(result.error ?? 'Failed to generate graphic')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    }

    setIsGeneratingGraphics(false)
    setActiveAgentId(null)
  }, [currentProject])

  const handleViewProject = useCallback((project: ContentProject) => {
    setCurrentProject(project)
    setGraphics(Array.isArray(project.graphics) ? project.graphics : [])
    if (project.content) {
      setActiveScreen('content-review')
    }
  }, [])

  const handleGoToGraphics = useCallback(() => {
    setActiveScreen('graphics-studio')
  }, [])

  const handleBackToDashboard = useCallback(() => {
    setActiveScreen('dashboard')
  }, [])

  const handleBackToReview = useCallback(() => {
    setActiveScreen('content-review')
  }, [])

  return (
    <ErrorBoundary>
      <div style={THEME_VARS} className="min-h-screen font-sans">
        <div
          className="min-h-screen"
          style={{
            background: 'linear-gradient(135deg, hsl(30 50% 97%) 0%, hsl(20 45% 95%) 35%, hsl(40 40% 96%) 70%, hsl(15 35% 97%) 100%)',
          }}
        >
          <Sidebar
            collapsed={sidebarCollapsed}
            setCollapsed={setSidebarCollapsed}
            activeScreen={activeScreen}
            setActiveScreen={setActiveScreen}
            projectCount={projects.length}
          />

          <main
            className="transition-all duration-300 ease-in-out min-h-screen"
            style={{ marginLeft: sidebarCollapsed ? '64px' : '256px' }}
          >
            <div className="p-6 lg:p-8 max-w-7xl mx-auto">
              {error && (
                <div
                  className="mb-4 p-3 rounded-xl border text-sm flex items-center justify-between"
                  style={{ background: 'hsl(0 84% 60% / 0.08)', borderColor: 'hsl(0 84% 60% / 0.2)', color: 'hsl(0 84% 60%)' }}
                >
                  <span>{error}</span>
                  <button onClick={() => setError(null)} className="text-xs font-semibold hover:underline">Dismiss</button>
                </div>
              )}

              {activeScreen === 'dashboard' && (
                <Dashboard
                  projects={projects}
                  onNewProject={() => setShowBriefModal(true)}
                  onViewProject={handleViewProject}
                  showSampleData={showSampleData}
                  setShowSampleData={setShowSampleData}
                  activeAgentId={activeAgentId}
                />
              )}

              {activeScreen === 'content-review' && currentProject && (
                <ContentReview
                  research={currentProject.research}
                  seo={currentProject.seo}
                  content={currentProject.content}
                  topic={currentProject.topic}
                  onBack={handleBackToDashboard}
                  onGenerateGraphics={handleGoToGraphics}
                />
              )}

              {activeScreen === 'content-review' && !currentProject && (
                <div className="text-center py-20">
                  <p className="text-sm" style={{ color: 'hsl(20 25% 45%)' }}>
                    No project selected. Go back to Dashboard to create or select a project.
                  </p>
                </div>
              )}

              {activeScreen === 'graphics-studio' && (
                <GraphicsStudio
                  contentTitle={currentProject?.content?.title ?? ''}
                  contentTopic={currentProject?.topic ?? ''}
                  contentBody={currentProject?.content?.content_body ?? ''}
                  graphics={graphics}
                  onBack={handleBackToReview}
                  onGenerate={handleGenerateGraphics}
                  isGenerating={isGeneratingGraphics}
                />
              )}
            </div>
          </main>

          <ContentBriefModal
            isOpen={showBriefModal}
            onClose={() => setShowBriefModal(false)}
            onSubmit={handleGenerateContent}
            isGenerating={isGenerating}
            generationStep={generationStep}
          />
        </div>
      </div>
    </ErrorBoundary>
  )
}
