'use client'

import React, { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FiX, FiZap, FiSearch, FiEdit, FiHash } from 'react-icons/fi'

interface ContentBrief {
  topic: string
  keywords: string[]
  contentType: string
  audience: string
  tone: string
}

interface ContentBriefModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (brief: ContentBrief) => void
  isGenerating: boolean
  generationStep: string
}

export default function ContentBriefModal({
  isOpen,
  onClose,
  onSubmit,
  isGenerating,
  generationStep,
}: ContentBriefModalProps) {
  const [formData, setFormData] = useState<ContentBrief>({
    topic: '',
    keywords: [],
    contentType: 'Blog Post',
    audience: '',
    tone: 'Professional',
  })
  const [keywordInput, setKeywordInput] = useState('')

  const handleAddKeyword = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && keywordInput.trim()) {
      e.preventDefault()
      const kw = keywordInput.trim()
      if (!formData.keywords.includes(kw)) {
        setFormData((prev) => ({ ...prev, keywords: [...prev.keywords, kw] }))
      }
      setKeywordInput('')
    }
  }, [keywordInput, formData.keywords])

  const handleRemoveKeyword = useCallback((kw: string) => {
    setFormData((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((k) => k !== kw),
    }))
  }, [])

  const handleSubmit = () => {
    if (!formData.topic.trim()) return
    onSubmit(formData)
  }

  if (!isOpen) return null

  const steps = [
    { label: 'Researching topic...', icon: FiSearch, done: generationStep !== 'Researching topic...' && isGenerating },
    { label: 'Analyzing SEO...', icon: FiHash, done: generationStep === 'Writing content...' },
    { label: 'Writing content...', icon: FiEdit, done: false },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={isGenerating ? undefined : onClose} />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg mx-4 rounded-2xl border shadow-2xl overflow-hidden"
        style={{
          background: 'hsl(30 40% 98%)',
          borderColor: 'rgba(255,255,255,0.18)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'hsl(30 35% 88%)' }}>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
            >
              <FiZap className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold font-sans" style={{ color: 'hsl(20 40% 10%)' }}>
              New Content Project
            </h2>
          </div>
          {!isGenerating && (
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-black/5 transition-colors" style={{ color: 'hsl(20 25% 45%)' }}>
              <FiX className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6">
          {isGenerating ? (
            <div className="py-8 space-y-6">
              <div className="text-center mb-6">
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center animate-pulse"
                  style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
                >
                  <FiZap className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-base" style={{ color: 'hsl(20 40% 10%)' }}>
                  AI Agents Working
                </h3>
                <p className="text-sm mt-1" style={{ color: 'hsl(20 25% 45%)' }}>
                  Our team of AI agents is creating your content
                </p>
              </div>
              <div className="space-y-3">
                {steps.map((step, i) => {
                  const isCurrent = generationStep === step.label
                  const isDone = step.done || (i === 0 && generationStep !== 'Researching topic...')
                  return (
                    <div
                      key={step.label}
                      className="flex items-center gap-3 p-3 rounded-xl transition-all"
                      style={{
                        background: isCurrent ? 'hsl(24 95% 53% / 0.08)' : isDone ? 'hsl(140 50% 50% / 0.06)' : 'transparent',
                        borderLeft: isCurrent ? '3px solid hsl(24 95% 53%)' : isDone ? '3px solid hsl(140 50% 50%)' : '3px solid transparent',
                      }}
                    >
                      <step.icon
                        className={`w-4 h-4 flex-shrink-0 ${isCurrent ? 'animate-pulse' : ''}`}
                        style={{ color: isCurrent ? 'hsl(24 95% 53%)' : isDone ? 'hsl(140 50% 50%)' : 'hsl(20 25% 45%)' }}
                      />
                      <span className="text-sm font-medium" style={{ color: isCurrent ? 'hsl(24 95% 53%)' : isDone ? 'hsl(140 50% 50%)' : 'hsl(20 25% 45%)' }}>
                        {step.label}
                      </span>
                      {isDone && <span className="ml-auto text-xs font-semibold" style={{ color: 'hsl(140 50% 50%)' }}>Done</span>}
                      {isCurrent && <span className="ml-auto text-xs font-semibold animate-pulse" style={{ color: 'hsl(24 95% 53%)' }}>In progress</span>}
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Topic */}
              <div className="space-y-1.5">
                <Label className="text-sm font-semibold" style={{ color: 'hsl(20 40% 10%)' }}>Topic *</Label>
                <Input
                  placeholder="e.g., The Future of AI in Marketing"
                  value={formData.topic}
                  onChange={(e) => setFormData((prev) => ({ ...prev, topic: e.target.value }))}
                  className="rounded-xl border"
                  style={{ borderColor: 'hsl(30 35% 88%)', background: 'white' }}
                />
              </div>

              {/* Keywords */}
              <div className="space-y-1.5">
                <Label className="text-sm font-semibold" style={{ color: 'hsl(20 40% 10%)' }}>Target Keywords</Label>
                <Input
                  placeholder="Type a keyword and press Enter"
                  value={keywordInput}
                  onChange={(e) => setKeywordInput(e.target.value)}
                  onKeyDown={handleAddKeyword}
                  className="rounded-xl border"
                  style={{ borderColor: 'hsl(30 35% 88%)', background: 'white' }}
                />
                {formData.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {formData.keywords.map((kw) => (
                      <Badge
                        key={kw}
                        className="rounded-lg pr-1 flex items-center gap-1 cursor-pointer border-0"
                        style={{ background: 'hsl(24 95% 53% / 0.1)', color: 'hsl(24 95% 53%)' }}
                        onClick={() => handleRemoveKeyword(kw)}
                      >
                        {kw}
                        <FiX className="w-3 h-3" />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Content Type & Tone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-sm font-semibold" style={{ color: 'hsl(20 40% 10%)' }}>Content Type</Label>
                  <Select
                    value={formData.contentType}
                    onValueChange={(v) => setFormData((prev) => ({ ...prev, contentType: v }))}
                  >
                    <SelectTrigger className="rounded-xl border" style={{ borderColor: 'hsl(30 35% 88%)', background: 'white' }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Blog Post">Blog Post</SelectItem>
                      <SelectItem value="Social Copy">Social Copy</SelectItem>
                      <SelectItem value="Article">Article</SelectItem>
                      <SelectItem value="Landing Page">Landing Page</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-semibold" style={{ color: 'hsl(20 40% 10%)' }}>Tone</Label>
                  <Select
                    value={formData.tone}
                    onValueChange={(v) => setFormData((prev) => ({ ...prev, tone: v }))}
                  >
                    <SelectTrigger className="rounded-xl border" style={{ borderColor: 'hsl(30 35% 88%)', background: 'white' }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Professional">Professional</SelectItem>
                      <SelectItem value="Conversational">Conversational</SelectItem>
                      <SelectItem value="Persuasive">Persuasive</SelectItem>
                      <SelectItem value="Casual">Casual</SelectItem>
                      <SelectItem value="Authoritative">Authoritative</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Target Audience */}
              <div className="space-y-1.5">
                <Label className="text-sm font-semibold" style={{ color: 'hsl(20 40% 10%)' }}>Target Audience</Label>
                <Input
                  placeholder="e.g., Marketing Managers, Tech Enthusiasts"
                  value={formData.audience}
                  onChange={(e) => setFormData((prev) => ({ ...prev, audience: e.target.value }))}
                  className="rounded-xl border"
                  style={{ borderColor: 'hsl(30 35% 88%)', background: 'white' }}
                />
              </div>

              {/* Submit */}
              <Button
                onClick={handleSubmit}
                disabled={!formData.topic.trim()}
                className="w-full rounded-xl font-semibold py-3 h-12 shadow-md transition-all duration-200 hover:shadow-lg disabled:opacity-50"
                style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
              >
                <FiZap className="w-4 h-4 mr-2" />
                Generate Content
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
