'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FiArrowLeft, FiDownload, FiRefreshCw, FiImage, FiLayout, FiStar, FiZap } from 'react-icons/fi'

interface GraphicResult {
  imageUrl: string
  name: string
  format: string
  description: string
  rationale: string
  styleElements: string[]
  usageRecommendations: string
}

interface GraphicsStudioProps {
  contentTitle: string
  contentTopic: string
  contentBody: string
  graphics: GraphicResult[]
  onBack: () => void
  onGenerate: (graphicType: string, styleNotes: string) => void
  isGenerating: boolean
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### ')) return <h4 key={i} className="font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## ')) return <h3 key={i} className="font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# ')) return <h2 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm">{line.slice(2)}</li>
        if (/^\d+\.\s/.test(line)) return <li key={i} className="ml-4 list-decimal text-sm">{line.replace(/^\d+\.\s/, '')}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm">{line}</p>
      })}
    </div>
  )
}

const GRAPHIC_TYPES = [
  { id: 'Hero Image', label: 'Hero Image', desc: 'Full-width header graphic', icon: FiImage },
  { id: 'Social Post', label: 'Social Post', desc: 'Square social media graphic', icon: FiLayout },
  { id: 'Banner', label: 'Banner', desc: 'Wide banner for ads/email', icon: FiLayout },
  { id: 'Infographic', label: 'Infographic', desc: 'Data-driven visual', icon: FiStar },
]

export default function GraphicsStudio({
  contentTitle,
  contentTopic,
  contentBody,
  graphics,
  onBack,
  onGenerate,
  isGenerating,
}: GraphicsStudioProps) {
  const [selectedType, setSelectedType] = useState('Hero Image')
  const [styleNotes, setStyleNotes] = useState('')

  const handleGenerate = () => {
    onGenerate(selectedType, styleNotes)
  }

  const handleDownload = (url: string, name: string) => {
    const a = document.createElement('a')
    a.href = url
    a.download = name || 'graphic.png'
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" onClick={onBack} className="rounded-xl px-3" style={{ color: 'hsl(20 25% 45%)' }}>
          <FiArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <div>
          <h1 className="text-xl font-bold font-sans" style={{ color: 'hsl(20 40% 10%)' }}>
            Graphics Studio
          </h1>
          <p className="text-sm" style={{ color: 'hsl(20 25% 45%)' }}>
            Generate marketing graphics for: {contentTitle || contentTopic}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Controls */}
        <div className="lg:col-span-4 space-y-4">
          {/* Graphic Type */}
          <Card className="border" style={{ background: 'rgba(255,255,255,0.75)', borderColor: 'hsl(30 35% 88%)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold" style={{ color: 'hsl(20 40% 10%)' }}>
                Graphic Type
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {GRAPHIC_TYPES.map((gt) => (
                <button
                  key={gt.id}
                  onClick={() => setSelectedType(gt.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 text-left"
                  style={{
                    background: selectedType === gt.id ? 'hsl(24 95% 53% / 0.08)' : 'transparent',
                    borderColor: selectedType === gt.id ? 'hsl(24 95% 53%)' : 'hsl(30 35% 88%)',
                  }}
                >
                  <gt.icon
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: selectedType === gt.id ? 'hsl(24 95% 53%)' : 'hsl(20 25% 45%)' }}
                  />
                  <div>
                    <p className="text-sm font-semibold" style={{ color: selectedType === gt.id ? 'hsl(24 95% 53%)' : 'hsl(20 40% 10%)' }}>
                      {gt.label}
                    </p>
                    <p className="text-xs" style={{ color: 'hsl(20 25% 45%)' }}>{gt.desc}</p>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Style Notes */}
          <Card className="border" style={{ background: 'rgba(255,255,255,0.75)', borderColor: 'hsl(30 35% 88%)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold" style={{ color: 'hsl(20 40% 10%)' }}>
                Style Direction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold" style={{ color: 'hsl(20 40% 10%)' }}>Style/Mood Notes</Label>
                <Input
                  placeholder="e.g., Modern, clean, warm tones, minimalist"
                  value={styleNotes}
                  onChange={(e) => setStyleNotes(e.target.value)}
                  className="rounded-xl border"
                  style={{ borderColor: 'hsl(30 35% 88%)', background: 'white' }}
                />
              </div>
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full rounded-xl font-semibold shadow-md transition-all duration-200 hover:shadow-lg h-11"
                style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
              >
                {isGenerating ? (
                  <>
                    <FiRefreshCw className="w-4 h-4 mr-2 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <FiZap className="w-4 h-4 mr-2" /> Generate Graphic
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-8">
          {graphics.length === 0 && !isGenerating ? (
            <Card className="border" style={{ background: 'rgba(255,255,255,0.75)', borderColor: 'hsl(30 35% 88%)' }}>
              <CardContent className="py-16 text-center">
                <div
                  className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{ background: 'hsl(30 35% 92%)', color: 'hsl(24 95% 53%)' }}
                >
                  <FiImage className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: 'hsl(20 40% 10%)' }}>
                  No graphics generated yet
                </h3>
                <p className="text-sm max-w-md mx-auto" style={{ color: 'hsl(20 25% 45%)' }}>
                  Select a graphic type, add optional style notes, and click Generate to create AI-powered marketing visuals.
                </p>
              </CardContent>
            </Card>
          ) : isGenerating && graphics.length === 0 ? (
            <Card className="border" style={{ background: 'rgba(255,255,255,0.75)', borderColor: 'hsl(30 35% 88%)' }}>
              <CardContent className="py-16 text-center">
                <div
                  className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center animate-pulse"
                  style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
                >
                  <FiImage className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: 'hsl(20 40% 10%)' }}>
                  Generating your graphic...
                </h3>
                <p className="text-sm" style={{ color: 'hsl(20 25% 45%)' }}>
                  Our AI is creating a custom {selectedType} for your content
                </p>
              </CardContent>
            </Card>
          ) : (
            <ScrollArea className="max-h-[calc(100vh-200px)]">
              <div className="space-y-4">
                {graphics.map((graphic, idx) => (
                  <Card key={idx} className="border overflow-hidden" style={{ background: 'rgba(255,255,255,0.85)', borderColor: 'hsl(30 35% 88%)' }}>
                    {/* Image */}
                    {graphic.imageUrl && (
                      <div className="relative bg-gray-100">
                        <img
                          src={graphic.imageUrl}
                          alt={graphic.name || `Graphic ${idx + 1}`}
                          className="w-full h-auto max-h-96 object-contain"
                        />
                        <div className="absolute top-3 right-3 flex gap-2">
                          <Button
                            size="sm"
                            className="rounded-lg shadow-lg h-8 px-3"
                            style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
                            onClick={() => handleDownload(graphic.imageUrl, graphic.name)}
                          >
                            <FiDownload className="w-3.5 h-3.5 mr-1" /> Download
                          </Button>
                        </div>
                      </div>
                    )}

                    <CardContent className="p-5 space-y-4">
                      {/* Description */}
                      {graphic.description && (
                        <div>
                          <p className="text-xs font-semibold mb-1" style={{ color: 'hsl(20 40% 10%)' }}>Description</p>
                          <div style={{ color: 'hsl(20 25% 45%)' }}>
                            {renderMarkdown(graphic.description)}
                          </div>
                        </div>
                      )}

                      {/* Design Rationale */}
                      {graphic.rationale && (
                        <div>
                          <p className="text-xs font-semibold mb-1" style={{ color: 'hsl(20 40% 10%)' }}>Design Rationale</p>
                          <div style={{ color: 'hsl(20 25% 45%)' }}>
                            {renderMarkdown(graphic.rationale)}
                          </div>
                        </div>
                      )}

                      {/* Style Elements */}
                      {Array.isArray(graphic.styleElements) && graphic.styleElements.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold mb-1.5" style={{ color: 'hsl(20 40% 10%)' }}>Style Elements</p>
                          <div className="flex flex-wrap gap-1.5">
                            {graphic.styleElements.map((el, i) => (
                              <Badge key={i} className="text-xs rounded-lg border-0" style={{ background: 'hsl(24 95% 53% / 0.1)', color: 'hsl(24 95% 53%)' }}>
                                {el}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Usage Recommendations */}
                      {graphic.usageRecommendations && (
                        <div>
                          <p className="text-xs font-semibold mb-1" style={{ color: 'hsl(20 40% 10%)' }}>Usage Recommendations</p>
                          <div style={{ color: 'hsl(20 25% 45%)' }}>
                            {renderMarkdown(graphic.usageRecommendations)}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </div>
    </div>
  )
}
