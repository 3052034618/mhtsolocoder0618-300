export type ArchiveType = 'photo' | 'document' | 'map' | 'genealogy' | 'newspaper' | 'artifact'

export type AccessLevel = 'public' | 'registered' | 'researcher' | 'staff' | 'sensitive'

export type ApprovalStatus = 'pending' | 'approved' | 'rejected'

export interface ArchiveMetadata {
  id: string
  title: string
  type: ArchiveType
  year: number
  yearPrecision: 'exact' | 'approximate' | 'range'
  yearEnd?: number
  source: string
  creator?: string
  description: string
  physicalFormat?: string
  dimensions?: string
  language?: string
  accessLevel: AccessLevel
  createdAt: string
  updatedAt: string
  catalogNumber?: string
}

export interface ArchivePerson {
  id: string
  name: string
  role?: string
  birthYear?: number
  deathYear?: number
  description?: string
}

export interface ArchivePlace {
  id: string
  name: string
  lat?: number
  lng?: number
  hierarchy?: string[]
  description?: string
}

export interface ArchiveTheme {
  id: string
  name: string
  color: string
  description?: string
}

export interface OCRResult {
  text: string
  confidence: number
  language: string
  processedAt: string
  segments: {
    text: string
    bbox: [number, number, number, number]
    confidence: number
  }[]
}

export interface ArchiveFile {
  id: string
  archiveId: string
  fileName: string
  fileType: string
  fileSize: number
  url: string
  thumbnailUrl: string
  pageNumber: number
  ocrResult?: OCRResult
  uploadedAt: string
}

export interface Archive {
  metadata: ArchiveMetadata
  files: ArchiveFile[]
  relatedPeople: ArchivePerson[]
  relatedPlaces: ArchivePlace[]
  relatedThemes: ArchiveTheme[]
  relatedArchives: string[]
  annotations: Annotation[]
}

export interface Annotation {
  id: string
  archiveId: string
  userId: string
  userName: string
  content: string
  targetPage?: number
  targetRegion?: [number, number, number, number]
  createdAt: string
  updatedAt: string
  replies: AnnotationReply[]
}

export interface AnnotationReply {
  id: string
  annotationId: string
  userId: string
  userName: string
  content: string
  createdAt: string
}

export interface User {
  id: string
  username: string
  displayName: string
  email: string
  role: 'admin' | 'staff' | 'researcher' | 'public'
  avatar?: string
  institution?: string
  createdAt: string
}

export interface AccessRequest {
  id: string
  archiveId: string
  userId: string
  userName: string
  userEmail: string
  purpose: string
  researchTopic?: string
  affiliation?: string
  status: ApprovalStatus
  requestedAt: string
  reviewedAt?: string
  reviewedBy?: string
  reviewerNote?: string
  expiresAt?: string
}

export interface Exhibition {
  id: string
  title: string
  subtitle?: string
  description: string
  coverImage: string
  curator: string
  curatorNote?: string
  published: boolean
  createdAt: string
  updatedAt: string
  sections: ExhibitionSection[]
}

export interface ExhibitionSection {
  id: string
  title: string
  description?: string
  order: number
  items: ExhibitionItem[]
}

export interface ExhibitionItem {
  id: string
  archiveId: string
  archiveTitle: string
  archiveFileUrl: string
  caption?: string
  order: number
}

export interface SearchResult {
  archive: Archive
  matchScore: number
  matchedFields: string[]
  highlightSnippets: {
    field: string
    text: string
  }[]
}
