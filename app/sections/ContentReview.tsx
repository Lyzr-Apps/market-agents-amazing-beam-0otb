'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { copyToClipboard } from '@/lib/clipboard'
import { FiCopy, FiCheck, FiArrowLeft, FiImage, FiDownload, FiTarget, FiBookOpen, FiTrendingUp, FiAlignLeft, FiBarChart2, FiStar, FiEye } from 'react-icons/fi'

interface ContentReviewProps {
  research: any
  seo: any
  content: any
  topic: string
  onBack: () => void
  onGenerateGraphics: () => void
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### ')) return <h4 key={i} className="font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## ')) return <h3 key={i} className="font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# ')) return <h2 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line)) return <li key={i} className="ml-4 list-decimal text-sm">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part)
}

export default function ContentReview({
  research,
  seo,
  content,
  topic,
  onBack,
  onGenerateGraphics,
}: ContentReviewProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyContent = async () => {
    const fullContent = `${content?.title ?? ''}\n\n${content?.content_body ?? ''}`
    const ok = await copyToClipboard(fullContent)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleExport = () => {
    const text = `Title: ${content?.title ?? ''}\nMeta Title: ${content?.meta_title ?? ''}\nMeta Description: ${content?.meta_description ?? ''}\n\n${content?.content_body ?? ''}\n\nWord Count: ${content?.word_count ?? ''}\nReadability: ${content?.readability_score ?? ''}\n\nKeywords Used: ${Array.isArray(content?.keywords_used) ? content.keywords_used.join(', ') : ''}\n\nCTA Suggestions:\n${Array.isArray(content?.cta_suggestions) ? content.cta_suggestions.map((c: string) => `- ${c}`).join('\n') : ''}`
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(content?.title ?? 'content').replace(/[^a-zA-Z0-9]/g, '_')}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onBack} className="rounded-xl px-3" style={{ color: 'hsl(20 25% 45%)' }}>
            <FiArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          <h1 className="text-xl font-bold font-sans truncate" style={{ color: 'hsl(20 40% 10%)' }}>
            {content?.title ?? topic}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleCopyContent} className="rounded-xl text-sm border" style={{ borderColor: 'hsl(30 35% 88%)', color: 'hsl(20 25% 45%)' }}>
            {copied ? <FiCheck className="w-4 h-4 mr-1" /> : <FiCopy className="w-4 h-4 mr-1" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
          <Button variant="outline" onClick={handleExport} className="rounded-xl text-sm border" style={{ borderColor: 'hsl(30 35% 88%)', color: 'hsl(20 25% 45%)' }}>
            <FiDownload className="w-4 h-4 mr-1" /> Export
          </Button>
          <Button onClick={onGenerateGraphics} className="rounded-xl text-sm font-semibold shadow-md" style={{ background: 'hsl(12 80% 50%)', color: 'hsl(30 40% 98%)' }}>
            <FiImage className="w-4 h-4 mr-1" /> Generate Graphics
          </Button>
        </div>
      </div>

      {/* 3 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Research */}
        <div className="lg:col-span-3">
          <Card className="border sticky top-4" style={{ background: 'rgba(255,255,255,0.75)', borderColor: 'hsl(30 35% 88%)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2" style={{ color: 'hsl(20 40% 10%)' }}>
                <FiBookOpen className="w-4 h-4" style={{ color: 'hsl(24 95% 53%)' }} />
                Research Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <ScrollArea className="max-h-[calc(100vh-240px)]">
                <Accordion type="multiple" defaultValue={['summary', 'insights']} className="space-y-1">
                  <AccordionItem value="summary" className="border-0">
                    <AccordionTrigger className="text-xs font-semibold py-2 hover:no-underline" style={{ color: 'hsl(20 40% 10%)' }}>
                      Research Summary
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="text-sm leading-relaxed" style={{ color: 'hsl(20 25% 45%)' }}>
                        {renderMarkdown(research?.research_summary ?? '')}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="insights" className="border-0">
                    <AccordionTrigger className="text-xs font-semibold py-2 hover:no-underline" style={{ color: 'hsl(20 40% 10%)' }}>
                      Key Insights
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1.5">
                        {Array.isArray(research?.key_insights) && research.key_insights.map((ins: string, i: number) => (
                          <li key={i} className="text-xs p-2 rounded-lg flex items-start gap-2" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                            <FiStar className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: 'hsl(24 95% 53%)' }} />
                            <span>{ins}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="competitors" className="border-0">
                    <AccordionTrigger className="text-xs font-semibold py-2 hover:no-underline" style={{ color: 'hsl(20 40% 10%)' }}>
                      Competitor Angles
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1">
                        {Array.isArray(research?.competitor_angles) && research.competitor_angles.map((ca: string, i: number) => (
                          <li key={i} className="text-xs p-2 rounded-lg" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                            {ca}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="subtopics" className="border-0">
                    <AccordionTrigger className="text-xs font-semibold py-2 hover:no-underline" style={{ color: 'hsl(20 40% 10%)' }}>
                      Trending Subtopics
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-wrap gap-1.5">
                        {Array.isArray(research?.trending_subtopics) && research.trending_subtopics.map((st: string, i: number) => (
                          <Badge key={i} className="text-xs rounded-lg border-0" style={{ background: 'hsl(24 95% 53% / 0.1)', color: 'hsl(24 95% 53%)' }}>
                            {st}
                          </Badge>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="datapoints" className="border-0">
                    <AccordionTrigger className="text-xs font-semibold py-2 hover:no-underline" style={{ color: 'hsl(20 40% 10%)' }}>
                      Data Points
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1">
                        {Array.isArray(research?.data_points) && research.data_points.map((dp: string, i: number) => (
                          <li key={i} className="text-xs p-2 rounded-lg flex items-start gap-2" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                            <FiBarChart2 className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: 'hsl(12 80% 50%)' }} />
                            <span>{dp}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="gaps" className="border-0">
                    <AccordionTrigger className="text-xs font-semibold py-2 hover:no-underline" style={{ color: 'hsl(20 40% 10%)' }}>
                      Content Gaps
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1">
                        {Array.isArray(research?.content_gaps) && research.content_gaps.map((cg: string, i: number) => (
                          <li key={i} className="text-xs p-2 rounded-lg" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                            {cg}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Center: Content Draft */}
        <div className="lg:col-span-6">
          <Card className="border" style={{ background: 'rgba(255,255,255,0.85)', borderColor: 'hsl(30 35% 88%)' }}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2" style={{ color: 'hsl(20 40% 10%)' }}>
                  <FiAlignLeft className="w-4 h-4" style={{ color: 'hsl(24 95% 53%)' }} />
                  Content Draft
                </CardTitle>
                <div className="flex items-center gap-2">
                  {content?.word_count && (
                    <Badge className="text-xs rounded-lg border-0" style={{ background: 'hsl(24 95% 53% / 0.1)', color: 'hsl(24 95% 53%)' }}>
                      {content.word_count} words
                    </Badge>
                  )}
                  {content?.readability_score && (
                    <Badge className="text-xs rounded-lg border-0" style={{ background: 'hsl(140 50% 50% / 0.1)', color: 'hsl(140 50% 30%)' }}>
                      Readability: {content.readability_score}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <ScrollArea className="max-h-[calc(100vh-300px)]">
                {/* Meta Preview */}
                {(content?.meta_title || content?.meta_description) && (
                  <div className="mb-5 p-4 rounded-xl border" style={{ background: 'hsl(30 40% 96%)', borderColor: 'hsl(30 35% 88%)' }}>
                    <p className="text-xs font-semibold mb-2 flex items-center gap-1" style={{ color: 'hsl(20 25% 45%)' }}>
                      <FiEye className="w-3 h-3" /> Search Preview
                    </p>
                    <p className="text-sm font-semibold" style={{ color: 'hsl(220 70% 45%)' }}>
                      {content?.meta_title ?? ''}
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'hsl(140 50% 30%)' }}>
                      example.com/blog/{(content?.title ?? '').toLowerCase().replace(/\s+/g, '-').slice(0, 30)}
                    </p>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'hsl(20 25% 45%)' }}>
                      {content?.meta_description ?? ''}
                    </p>
                  </div>
                )}

                {/* Title */}
                <h2 className="text-xl font-bold mb-4 font-sans" style={{ color: 'hsl(20 40% 10%)' }}>
                  {content?.title ?? ''}
                </h2>

                {/* Body */}
                <div className="prose-sm" style={{ color: 'hsl(20 25% 35%)' }}>
                  {renderMarkdown(content?.content_body ?? '')}
                </div>

                {/* Keywords Used */}
                {Array.isArray(content?.keywords_used) && content.keywords_used.length > 0 && (
                  <div className="mt-6 pt-4 border-t" style={{ borderColor: 'hsl(30 35% 88%)' }}>
                    <p className="text-xs font-semibold mb-2" style={{ color: 'hsl(20 40% 10%)' }}>Keywords Used</p>
                    <div className="flex flex-wrap gap-1.5">
                      {content.keywords_used.map((kw: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-xs rounded-lg" style={{ borderColor: 'hsl(30 35% 88%)', color: 'hsl(20 25% 45%)' }}>
                          {kw}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA Suggestions */}
                {Array.isArray(content?.cta_suggestions) && content.cta_suggestions.length > 0 && (
                  <div className="mt-4 pt-4 border-t" style={{ borderColor: 'hsl(30 35% 88%)' }}>
                    <p className="text-xs font-semibold mb-2" style={{ color: 'hsl(20 40% 10%)' }}>CTA Suggestions</p>
                    <ul className="space-y-1.5">
                      {content.cta_suggestions.map((cta: string, i: number) => (
                        <li key={i} className="text-xs p-2 rounded-lg flex items-start gap-2" style={{ background: 'hsl(24 95% 53% / 0.06)', color: 'hsl(20 25% 45%)' }}>
                          <FiTarget className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: 'hsl(24 95% 53%)' }} />
                          <span>{cta}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Right: SEO */}
        <div className="lg:col-span-3">
          <Card className="border sticky top-4" style={{ background: 'rgba(255,255,255,0.75)', borderColor: 'hsl(30 35% 88%)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2" style={{ color: 'hsl(20 40% 10%)' }}>
                <FiTarget className="w-4 h-4" style={{ color: 'hsl(12 80% 50%)' }} />
                SEO Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <ScrollArea className="max-h-[calc(100vh-240px)]">
                <div className="space-y-4">
                  {/* Search Intent */}
                  {seo?.search_intent && (
                    <div>
                      <p className="text-xs font-semibold mb-1" style={{ color: 'hsl(20 40% 10%)' }}>Search Intent</p>
                      <Badge className="text-xs rounded-lg border-0" style={{ background: 'hsl(12 80% 50% / 0.1)', color: 'hsl(12 80% 50%)' }}>
                        {seo.search_intent}
                      </Badge>
                    </div>
                  )}

                  {/* Primary Keywords */}
                  {Array.isArray(seo?.primary_keywords) && seo.primary_keywords.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold mb-1.5" style={{ color: 'hsl(20 40% 10%)' }}>Primary Keywords</p>
                      <div className="flex flex-wrap gap-1.5">
                        {seo.primary_keywords.map((kw: string, i: number) => (
                          <Badge key={i} className="text-xs rounded-lg border-0" style={{ background: 'hsl(24 95% 53% / 0.1)', color: 'hsl(24 95% 53%)' }}>
                            {kw}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Secondary Keywords */}
                  {Array.isArray(seo?.secondary_keywords) && seo.secondary_keywords.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold mb-1.5" style={{ color: 'hsl(20 40% 10%)' }}>Secondary Keywords</p>
                      <div className="flex flex-wrap gap-1.5">
                        {seo.secondary_keywords.map((kw: string, i: number) => (
                          <Badge key={i} variant="outline" className="text-xs rounded-lg" style={{ borderColor: 'hsl(30 35% 88%)', color: 'hsl(20 25% 45%)' }}>
                            {kw}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Semantic Clusters */}
                  {Array.isArray(seo?.semantic_clusters) && seo.semantic_clusters.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold mb-1.5" style={{ color: 'hsl(20 40% 10%)' }}>Semantic Clusters</p>
                      <ul className="space-y-1">
                        {seo.semantic_clusters.map((sc: string, i: number) => (
                          <li key={i} className="text-xs p-1.5 rounded-lg" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                            {sc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Meta Title */}
                  {seo?.meta_title && (
                    <div>
                      <p className="text-xs font-semibold mb-1 flex items-center justify-between" style={{ color: 'hsl(20 40% 10%)' }}>
                        <span>Meta Title</span>
                        <span className="font-normal" style={{ color: 'hsl(20 25% 45%)' }}>{seo.meta_title.length}/60</span>
                      </p>
                      <p className="text-xs p-2 rounded-lg" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                        {seo.meta_title}
                      </p>
                    </div>
                  )}

                  {/* Meta Description */}
                  {seo?.meta_description && (
                    <div>
                      <p className="text-xs font-semibold mb-1 flex items-center justify-between" style={{ color: 'hsl(20 40% 10%)' }}>
                        <span>Meta Description</span>
                        <span className="font-normal" style={{ color: 'hsl(20 25% 45%)' }}>{seo.meta_description.length}/160</span>
                      </p>
                      <p className="text-xs p-2 rounded-lg leading-relaxed" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                        {seo.meta_description}
                      </p>
                    </div>
                  )}

                  {/* Heading Structure */}
                  {Array.isArray(seo?.heading_structure) && seo.heading_structure.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold mb-1.5" style={{ color: 'hsl(20 40% 10%)' }}>Heading Structure</p>
                      <ol className="space-y-1">
                        {seo.heading_structure.map((h: string, i: number) => (
                          <li key={i} className="text-xs p-1.5 rounded-lg flex items-start gap-2" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                            <span className="font-bold flex-shrink-0" style={{ color: 'hsl(24 95% 53%)' }}>{i + 1}.</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Optimization Tactics */}
                  {Array.isArray(seo?.optimization_tactics) && seo.optimization_tactics.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold mb-1.5" style={{ color: 'hsl(20 40% 10%)' }}>Optimization Tactics</p>
                      <ul className="space-y-1">
                        {seo.optimization_tactics.map((tactic: string, i: number) => (
                          <li key={i} className="text-xs p-1.5 rounded-lg flex items-start gap-2" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                            <FiCheck className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: 'hsl(140 50% 50%)' }} />
                            <span>{tactic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Word Count */}
                  {seo?.recommended_word_count && (
                    <div>
                      <p className="text-xs font-semibold mb-1" style={{ color: 'hsl(20 40% 10%)' }}>Recommended Word Count</p>
                      <Badge className="text-xs rounded-lg border-0" style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}>
                        {seo.recommended_word_count}
                      </Badge>
                    </div>
                  )}

                  {/* Snippet Opportunities */}
                  {Array.isArray(seo?.snippet_opportunities) && seo.snippet_opportunities.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold mb-1.5" style={{ color: 'hsl(20 40% 10%)' }}>Snippet Opportunities</p>
                      <ul className="space-y-1">
                        {seo.snippet_opportunities.map((snip: string, i: number) => (
                          <li key={i} className="text-xs p-1.5 rounded-lg flex items-start gap-2" style={{ background: 'hsl(24 95% 53% / 0.06)', color: 'hsl(20 25% 45%)' }}>
                            <FiTrendingUp className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: 'hsl(24 95% 53%)' }} />
                            <span>{snip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
