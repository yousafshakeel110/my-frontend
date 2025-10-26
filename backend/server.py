from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class Newsletter(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class NewsletterCreate(BaseModel):
    email: EmailStr

class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class LeadCreate(BaseModel):
    name: str
    email: EmailStr

class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    title: str
    description: str
    price: float
    category: str
    image: str
    popular: bool = False

class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    title: str
    excerpt: str
    content: str
    author: str
    date: str
    image: str

# Routes
@api_router.get("/")
async def root():
    return {"message": "ArchiMind AI API"}

@api_router.post("/newsletter", response_model=Newsletter)
async def subscribe_newsletter(input: NewsletterCreate):
    newsletter_dict = input.model_dump()
    newsletter_obj = Newsletter(**newsletter_dict)
    
    doc = newsletter_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.newsletters.insert_one(doc)
    return newsletter_obj

@api_router.post("/contact", response_model=Contact)
async def submit_contact(input: ContactCreate):
    contact_dict = input.model_dump()
    contact_obj = Contact(**contact_dict)
    
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.contacts.insert_one(doc)
    return contact_obj

@api_router.post("/leads", response_model=Lead)
async def submit_lead(input: LeadCreate):
    lead_dict = input.model_dump()
    lead_obj = Lead(**lead_dict)
    
    doc = lead_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.leads.insert_one(doc)
    return lead_obj

@api_router.get("/products", response_model=List[Product])
async def get_products():
    products = [
        {
            "id": "1",
            "title": "Premium Revit Templates Bundle",
            "description": "50+ professional Revit templates for residential and commercial projects",
            "price": 149.99,
            "category": "CAD & Revit Templates",
            "image": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500&h=300&fit=crop",
            "popular": True
        },
        {
            "id": "2",
            "title": "AI Prompt Pack for Architects",
            "description": "200+ tested AI prompts for architecture visualization and design",
            "price": 49.99,
            "category": "AI Prompt Packs",
            "image": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop",
            "popular": True
        },
        {
            "id": "3",
            "title": "V-Ray Render Presets Collection",
            "description": "Professional lighting and material presets for photorealistic renders",
            "price": 79.99,
            "category": "3D Render Presets",
            "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=300&fit=crop",
            "popular": False
        },
        {
            "id": "4",
            "title": "Architecture Studio Branding Kit",
            "description": "Complete branding package with logo templates, presentations, and marketing materials",
            "price": 99.99,
            "category": "Branding Kits",
            "image": "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=500&h=300&fit=crop",
            "popular": False
        },
        {
            "id": "5",
            "title": "AI + Architecture: The Complete Guide",
            "description": "250-page comprehensive e-book on integrating AI in architectural workflows",
            "price": 39.99,
            "category": "E-books",
            "image": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=300&fit=crop",
            "popular": True
        },
        {
            "id": "6",
            "title": "Lumion Scene Presets Pack",
            "description": "30+ cinematic scene presets for stunning architectural visualizations",
            "price": 59.99,
            "category": "3D Render Presets",
            "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=300&fit=crop",
            "popular": False
        }
    ]
    return products

@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts():
    posts = [
        {
            "id": "1",
            "title": "Top 5 AI Tools Revolutionizing Architecture",
            "excerpt": "Discover the latest AI-powered tools transforming how architects design and visualize buildings.",
            "content": "Artificial intelligence is reshaping the architecture industry at an unprecedented pace. In this comprehensive guide, we explore the top 5 AI tools that are revolutionizing how architects approach design, visualization, and project management.\n\n**1. Generative Design Platforms**\nGenerative design uses AI algorithms to explore thousands of design variations based on your constraints and goals. Tools like Autodesk's generative design feature can optimize building layouts for factors like natural light, structural efficiency, and energy performance.\n\n**2. AI-Powered Floor Plan Generators**\nModern AI tools can generate functional floor plans in minutes based on simple parameters like square footage, room requirements, and style preferences. These tools accelerate the early design phase and provide creative starting points.\n\n**3. Intelligent 3D Modeling Assistants**\nAI assistants can now help architects create 3D models faster by understanding verbal or text descriptions and automatically generating geometry. This reduces modeling time significantly.\n\n**4. Predictive Energy Analysis**\nAI-driven energy analysis tools can predict building performance before construction begins, helping architects design more sustainable and efficient structures.\n\n**5. Style Transfer for Facades**\nAI style transfer technology allows architects to experiment with different facade treatments and architectural styles instantly, providing visual alternatives without manual remodeling.\n\n**Conclusion**\nThese AI tools are not replacing architects but empowering them to work faster, explore more options, and deliver better results. The future of architecture is collaborative, with AI handling repetitive tasks while architects focus on creativity and strategy.",
            "author": "Sarah Chen",
            "date": "2025-01-15",
            "image": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop"
        },
        {
            "id": "2",
            "title": "Using AI for Interior Design — Step by Step",
            "excerpt": "Learn how to leverage AI tools to create stunning interior designs efficiently and creatively.",
            "content": "Interior design has entered a new era with AI-powered tools that can generate concepts, suggest color palettes, and even visualize entire rooms in seconds. Here's your step-by-step guide to integrating AI into your interior design workflow.\n\n**Step 1: Define Your Design Brief**\nStart by clearly defining the space requirements, style preferences, and functional needs. AI tools work best when given specific parameters.\n\n**Step 2: Generate Initial Concepts**\nUse AI image generation tools to create mood boards and initial concept visuals. Input descriptions like \"minimalist living room with natural materials and warm lighting\" to get started.\n\n**Step 3: Refine Color Palettes**\nAI color palette generators can analyze your concept images and suggest harmonious color schemes that match your desired aesthetic.\n\n**Step 4: Create 3D Visualizations**\nModern AI tools can convert 2D floor plans into 3D visualizations or transform simple sketches into photorealistic renders.\n\n**Step 5: Iterate and Optimize**\nUse AI to quickly generate variations of your design. Change furniture layouts, materials, or lighting with simple prompts and see results instantly.\n\n**Step 6: Client Presentation**\nCompile your AI-generated visuals into a professional presentation. Many clients appreciate seeing multiple design options quickly.\n\n**Best Practices:**\n- Always add your personal design expertise to AI outputs\n- Use AI for exploration, not as final solutions\n- Verify that AI-generated designs are structurally and functionally sound\n- Combine AI tools with traditional design software for best results\n\n**Conclusion**\nAI is a powerful assistant in interior design, dramatically speeding up the concept phase and allowing designers to explore more creative directions in less time.",
            "author": "Michael Rodriguez",
            "date": "2025-01-10",
            "image": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=400&fit=crop"
        },
        {
            "id": "3",
            "title": "How to Generate Floor Plans with AI",
            "excerpt": "A practical guide to using AI-powered tools for generating functional and efficient floor plans.",
            "content": "Creating floor plans is one of the most time-consuming aspects of architectural design. AI-powered floor plan generators are changing this by automating much of the process while maintaining design quality and functionality.\n\n**Understanding AI Floor Plan Generation**\nAI floor plan generators use machine learning models trained on thousands of architectural drawings. They understand spatial relationships, building codes, and design principles to create functional layouts.\n\n**Getting Started**\nMost AI floor plan tools require basic inputs:\n- Total square footage\n- Number and types of rooms\n- Lot dimensions and constraints\n- Style preferences (open concept, traditional, etc.)\n- Special requirements (accessibility, views, etc.)\n\n**The Generation Process**\n1. **Input Parameters**: Enter your project requirements into the AI tool\n2. **AI Processing**: The algorithm generates multiple layout options\n3. **Review Options**: Examine the generated floor plans\n4. **Refine and Iterate**: Adjust parameters and regenerate as needed\n5. **Export and Enhance**: Export the selected plan for further refinement in CAD\n\n**Key Features to Look For**\n- Code compliance checking\n- Furniture placement suggestions\n- Natural light optimization\n- Circulation flow analysis\n- Energy efficiency considerations\n\n**Advantages of AI Floor Plan Generation**\n- **Speed**: Generate dozens of options in minutes\n- **Exploration**: Discover layouts you might not have considered\n- **Optimization**: AI can optimize for specific metrics like square footage efficiency\n- **Consistency**: Maintain consistent room sizes and proportions\n\n**Limitations and Considerations**\n- AI-generated plans require professional review\n- Site-specific constraints may need manual adjustment\n- Creative architectural features often require human input\n- Building codes vary by location and must be verified\n\n**Best Practices**\n1. Start with AI-generated options to explore possibilities\n2. Use AI output as a foundation, not a final product\n3. Always apply your architectural expertise and local knowledge\n4. Verify compliance with local building codes\n5. Consider site-specific factors that AI might miss\n\n**Conclusion**\nAI floor plan generators are valuable tools that accelerate the design process and provide creative starting points. When combined with professional expertise, they enable architects to deliver better results faster.",
            "author": "Emily Watson",
            "date": "2025-01-05",
            "image": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=400&fit=crop"
        }
    ]
    return posts

@api_router.get("/blog/{post_id}", response_model=BlogPost)
async def get_blog_post(post_id: str):
    posts = await get_blog_posts()
    for post in posts:
        if post["id"] == post_id:
            return post
    raise HTTPException(status_code=404, detail="Blog post not found")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()