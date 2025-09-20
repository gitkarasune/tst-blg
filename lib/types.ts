export interface Blog {
  id: number
  title: string
  content: string
  image_url: string | null
  userId: string
  created_at: string
  updated_at: string
}

export interface CreateBlogRequest {
  title: string
  content: string
  image_url?: string
  userId: string
}

export interface BlogFormData {
  prompt: string
}
