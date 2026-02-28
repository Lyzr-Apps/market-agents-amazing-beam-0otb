'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { FiPlus, FiFileText, FiImage, FiTrendingUp, FiClock, FiArrowRight } from 'react-icons/fi'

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
  graphics?: any[]
}

interface DashboardProps {
  projects: ContentProject[]
  onNewProject: () => void
  onViewProject: (project: ContentProject) => void
  showSampleData: boolean
  setShowSampleData: (v: boolean) => void
  activeAgentId: string | null
}

const SAMPLE_PROJECTS: ContentProject[] = [
  {
    id: 'sample-1',
    topic: 'The Future of AI in Marketing',
    keywords: ['AI marketing', 'automation', 'machine learning'],
    contentType: 'Blog Post',
    audience: 'Marketing Managers',
    tone: 'Professional',
    status: 'complete',
    createdAt: '2026-02-27',
  },
  {
    id: 'sample-2',
    topic: 'Email Personalization Strategies',
    keywords: ['email marketing', 'personalization', 'conversion'],
    contentType: 'Article',
    audience: 'Digital Marketers',
    tone: 'Conversational',
    status: 'in-review',
    createdAt: '2026-02-26',
  },
  {
    id: 'sample-3',
    topic: 'Social Media Trends 2026',
    keywords: ['social media', 'trends', 'engagement'],
    contentType: 'Social Copy',
    audience: 'Social Media Managers',
    tone: 'Casual',
    status: 'draft',
    createdAt: '2026-02-25',
  },
]

const statusColors: Record<string, { bg: string; text: string }> = {
  draft: { bg: 'hsl(30 30% 90%)', text: 'hsl(20 25% 45%)' },
  'in-review': { bg: 'hsl(40 90% 90%)', text: 'hsl(40 80% 30%)' },
  complete: { bg: 'hsl(140 50% 90%)', text: 'hsl(140 50% 30%)' },
}

export default function Dashboard({
  projects,
  onNewProject,
  onViewProject,
  showSampleData,
  setShowSampleData,
  activeAgentId,
}: DashboardProps) {
  const displayProjects = showSampleData ? SAMPLE_PROJECTS : projects

  const stats = [
    { label: 'Projects This Month', value: displayProjects.length, icon: FiFileText, color: 'hsl(24 95% 53%)' },
    { label: 'Content Generated', value: displayProjects.filter((p) => p.status === 'complete' || p.status === 'in-review').length, icon: FiTrendingUp, color: 'hsl(12 80% 50%)' },
    { label: 'Graphics Created', value: displayProjects.filter((p) => Array.isArray(p.graphics) && p.graphics.length > 0).length, icon: FiImage, color: 'hsl(280 60% 55%)' },
  ]

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-sans" style={{ color: 'hsl(20 40% 10%)' }}>
            Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: 'hsl(20 25% 45%)' }}>
            Manage your content production pipeline
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium" style={{ color: 'hsl(20 25% 45%)' }}>Sample Data</span>
            <Switch checked={showSampleData} onCheckedChange={setShowSampleData} />
          </div>
          <Button
            onClick={onNewProject}
            className="rounded-xl font-semibold shadow-md transition-all duration-200 hover:shadow-lg"
            style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
          >
            <FiPlus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card
            key={stat.label}
            className="border backdrop-blur-md"
            style={{
              background: 'rgba(255,255,255,0.75)',
              borderColor: 'rgba(255,255,255,0.18)',
            }}
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${stat.color}15`, color: stat.color }}
              >
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold" style={{ color: 'hsl(20 40% 10%)' }}>{stat.value}</p>
                <p className="text-xs font-medium" style={{ color: 'hsl(20 25% 45%)' }}>{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Projects */}
      {displayProjects.length === 0 ? (
        <Card
          className="border"
          style={{ background: 'rgba(255,255,255,0.75)', borderColor: 'hsl(30 35% 88%)' }}
        >
          <CardContent className="py-16 text-center">
            <div
              className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
              style={{ background: 'hsl(30 35% 92%)', color: 'hsl(24 95% 53%)' }}
            >
              <FiFileText className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'hsl(20 40% 10%)' }}>
              Create your first content project
            </h3>
            <p className="text-sm mb-6 max-w-md mx-auto" style={{ color: 'hsl(20 25% 45%)' }}>
              Our AI agents will research your topic, optimize for SEO, write compelling content, and generate graphics -- all in one workflow.
            </p>
            <Button
              onClick={onNewProject}
              className="rounded-xl font-semibold"
              style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
            >
              <FiPlus className="w-4 h-4 mr-2" />
              Start Your First Project
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayProjects.map((project) => {
            const sc = statusColors[project.status] ?? statusColors.draft
            return (
              <Card
                key={project.id}
                className="border cursor-pointer group transition-all duration-200 hover:shadow-lg"
                style={{
                  background: 'rgba(255,255,255,0.75)',
                  borderColor: 'hsl(30 35% 88%)',
                }}
                onClick={() => onViewProject(project)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-sm font-semibold leading-snug line-clamp-2" style={{ color: 'hsl(20 40% 10%)' }}>
                      {project.topic}
                    </CardTitle>
                    <FiArrowRight className="w-4 h-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'hsl(24 95% 53%)' }} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className="text-xs rounded-lg" style={{ borderColor: 'hsl(30 35% 88%)', color: 'hsl(20 25% 45%)' }}>
                      {project.contentType}
                    </Badge>
                    <Badge
                      className="text-xs rounded-lg capitalize border-0"
                      style={{ background: sc.bg, color: sc.text }}
                    >
                      {project.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {Array.isArray(project.keywords) && project.keywords.slice(0, 3).map((kw) => (
                      <span key={kw} className="text-xs px-2 py-0.5 rounded-md" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                        {kw}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-xs" style={{ color: 'hsl(20 25% 45%)' }}>
                    <FiClock className="w-3 h-3" />
                    <span>{project.createdAt}</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Agent Status */}
      <Card className="border" style={{ background: 'rgba(255,255,255,0.6)', borderColor: 'hsl(30 35% 88%)' }}>
        <CardContent className="p-4">
          <p className="text-xs font-semibold mb-2" style={{ color: 'hsl(20 40% 10%)' }}>AI Agents</p>
          <div className="flex flex-wrap gap-3">
            {[
              { id: '69a296e23ce1cadc5d8c9929', name: 'Production Manager' },
              { id: '69a296cb0082f39a3a37ce57', name: 'Topic Research' },
              { id: '69a296ccbb857be96e3e20ef', name: 'SEO Analyst' },
              { id: '69a296ccdd5a942ec2a6e74e', name: 'Content Writer' },
              { id: '69a296f1ad98307a3fb27988', name: 'Graphic Generator' },
            ].map((agent) => (
              <div key={agent.id} className="flex items-center gap-1.5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: activeAgentId === agent.id ? 'hsl(24 95% 53%)' : 'hsl(140 50% 50%)',
                    boxShadow: activeAgentId === agent.id ? '0 0 6px hsl(24 95% 53%)' : 'none',
                  }}
                />
                <span className="text-xs" style={{ color: 'hsl(20 25% 45%)' }}>{agent.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
