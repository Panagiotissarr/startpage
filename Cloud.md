# Cloud API Documentation

## Overview
The Cloud API allows you to programmatically manage your data feed. You can add, update, delete, and query data that Cloud can use as context.

## Base URL
```
https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api
```

## Authentication
All requests require an API key passed in the `x-api-key` header.

```
x-api-key: your_api_key_here
```

---

## Endpoints

### GET /info
Get API information and statistics.

**Response:**
```json
{
  "success": true,
  "api_version": "1.0.0",
  "data_items": 5,
  "endpoints": [...]
}
```

---

### GET /data
List all your data feed items.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "My Note",
      "content": "Content here...",
      "metadata": {},
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### POST /data
Add a new data item to your feed.

**Request Body:**
```json
{
  "title": "My New Data",
  "content": "The content you want Cloud to know about",
  "metadata": {
    "category": "notes",
    "tags": ["important", "work"]
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "My New Data",
    "content": "...",
    "metadata": {...},
    "created_at": "..."
  }
}
```

---

### POST /data/bulk
Bulk add multiple data items at once (max 100 per request). Great for importing knowledge bases, FAQs, or documentation.

**Request Body:**
```json
{
  "items": [
    {
      "title": "Company FAQ 1",
      "content": "What is your return policy? We offer 30-day returns.",
      "metadata": { "category": "faq" }
    },
    {
      "title": "Company FAQ 2",
      "content": "How do I contact support? Email support@example.com",
      "metadata": { "category": "faq" }
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

---

### PUT /data/:id
Update an existing data item.

**Request Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content"
}
```

---

### DELETE /data/:id
Delete a data item.

**Response:**
```json
{
  "success": true,
  "message": "Data deleted"
}
```

---

### GET /query
Query your data feed. Useful for AI context retrieval.

**Query Parameters:**
- `q` - Search term (optional, searches title and content)
- `instructions` - Custom instructions (optional, prepended to the formatted output as context for AI systems)

**Examples:**
```
GET /query?q=meeting notes
GET /query?instructions=Summarize all entries as bullet points
GET /query?q=project&instructions=Focus on deadlines and action items
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "instructions": "Summarize all entries as bullet points",
  "formatted": "# Instructions\nSummarize all entries as bullet points\n\n---\n\n## Title 1\nContent...",
  "raw": [...]
}
```

The `formatted` field provides data in a markdown format ideal for feeding to AI systems. When `instructions` is provided, it is prepended as a heading before the data.

---

### POST /extract
Extract and summarize content from a website URL. Supports optimized extraction for Reddit, YouTube, Stack Overflow, Quora, and Internet Archive (Wayback Machine). Other URLs are also supported with generic extraction.

**Request Body:**
```json
{
  "url": "https://www.reddit.com/r/programming/comments/abc123/my_post",
  "instructions": "Focus on the top comments"
}
```

**Parameters:**
- `url` (required) - The URL to extract content from
- `instructions` (optional) - Custom instructions to guide extraction

**Supported Sites (optimized):**
- **Reddit** - Extracts post title, author, subreddit, body, and top comments
- **YouTube** - Extracts video title, channel, description, and content summary
- **Stack Overflow** - Extracts question, tags, accepted/top answers with code blocks
- **Quora** - Extracts question and top answers
- **Internet Archive** - Extracts archived page content and metadata
- **Any other URL** - Generic content extraction and summary

**Response:**
```json
{
  "success": true,
  "url": "https://www.reddit.com/r/programming/comments/abc123",
  "site_type": "reddit",
  "content": "## Post Title\nBy u/author in r/programming\n\nPost content here...\n\n### Top Comments\n..."
}
```

---

### POST /search
Perform an AI-powered web search. Returns a grounded answer with real-time information.

**Request Body:**
```json
{
  "query": "What are the latest developments in AI?"
}
```

**Response:**
```json
{
  "success": true,
  "query": "What are the latest developments in AI?",
  "answer": "Here are the latest developments in AI..."
}
```

---

### POST /chat
Chat with an AI that has access to your data feed as context. Perfect for building smart assistants that know your data.

**Request Body:**
```json
{
  "message": "Summarize my meeting notes from last week",
  "use_data_feed": true,
  "system_prompt": "You are a helpful assistant for a software team"
}
```

**Parameters:**
- `message` (required) - Your question or prompt
- `use_data_feed` (optional, default: true) - Whether to include your data feed as AI context
- `system_prompt` (optional) - Custom system prompt to guide AI behavior

**Response:**
```json
{
  "success": true,
  "message": "Summarize my meeting notes from last week",
  "answer": "Based on your data, here are the key points...",
  "used_data_feed": true
}
```
Chat with an AI that has access to your data feed as context. Perfect for building smart assistants that know your data.

**Request Body:**
```json
{
  "message": "Summarize my meeting notes from last week",
  "use_data_feed": true,
  "system_prompt": "You are a helpful assistant for a software team"
}
```

**Parameters:**
- `message` (required) - Your question or prompt
- `use_data_feed` (optional, default: true) - Whether to include your data feed as AI context
- `system_prompt` (optional) - Custom system prompt to guide AI behavior

**Response:**
```json
{
  "success": true,
  "message": "Summarize my meeting notes from last week",
  "answer": "Based on your data, here are the key points...",
  "used_data_feed": true
}
```

---

## Example Usage

### cURL
```bash
# Add data
curl -X POST "https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api/data" \
  -H "x-api-key: your_api_key" \
  -H "Content-Type: application/json" \
  -d '{"title": "Meeting Notes", "content": "Discussed Q1 goals..."}'

# Bulk import data
curl -X POST "https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api/data/bulk" \
  -H "x-api-key: your_api_key" \
  -H "Content-Type: application/json" \
  -d '{"items": [{"title": "FAQ 1", "content": "Answer 1"}, {"title": "FAQ 2", "content": "Answer 2"}]}'

# Query data
curl "https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api/query?q=meeting" \
  -H "x-api-key: your_api_key"

# Web search
curl -X POST "https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api/search" \
  -H "x-api-key: your_api_key" \
  -H "Content-Type: application/json" \
  -d '{"query": "latest AI news"}'

# AI chat with data context
curl -X POST "https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api/chat" \
  -H "x-api-key: your_api_key" \
  -H "Content-Type: application/json" \
  -d '{"message": "Summarize my notes", "use_data_feed": true}'

# Extract website content
curl -X POST "https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api/extract" \
  -H "x-api-key: your_api_key" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.reddit.com/r/programming/comments/abc123", "instructions": "Focus on top comments"}'

# Extract YouTube video info
curl -X POST "https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api/extract" \
  -H "x-api-key: your_api_key" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}'
```

### JavaScript/TypeScript
```javascript
const API_KEY = 'your_api_key';
const BASE_URL = 'https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api';

// Add data
const response = await fetch(`${BASE_URL}/data`, {
  method: 'POST',
  headers: {
    'x-api-key': API_KEY,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'Meeting Notes',
    content: 'Discussed Q1 goals and team assignments.',
    metadata: { date: '2024-01-15', attendees: 5 }
  }),
});

const result = await response.json();
console.log(result);
```

### Python
```python
import requests

API_KEY = 'your_api_key'
BASE_URL = 'https://fpxtucteydpmuswitebs.supabase.co/functions/v1/api'

# Add data
response = requests.post(
    f'{BASE_URL}/data',
    headers={'x-api-key': API_KEY},
    json={
        'title': 'Meeting Notes',
        'content': 'Discussed Q1 goals...',
        'metadata': {'date': '2024-01-15'}
    }
)

print(response.json())
```

---

## Error Responses

All errors follow this format:
```json
{
  "error": "Error message here"
}
```

**Common Status Codes:**
- `401` - Missing or invalid API key
- `400` - Bad request (missing required fields)
- `404` - Endpoint not found
- `500` - Server error
