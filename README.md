# Smart Content Aggregator API

A RESTful API for a content aggregator service built with TypeScript, Node.js, Express, MongoDB, and Hugging Face's summarization API.

## Setup Instructions

1. **Clone the Repository**:
   ```bash
   git clone git@github.com:uferekalu/smart-content-aggregator.git
   cd smart-content-aggregator
   
2. **Install Dependencies**:
    ```bash
    npm install

3. **Set Up Environmental Variables**:
    **Create a .env file in the root directory and add**:
    **Ensure you provide your huggingface api-key for summarization**:
    MONGODB_URI=mongodb://localhost:27017/content-aggregator
    PORT=3000
    HUGGINGFACE_API_KEY=<your-huggingface-api-key>

4. **Run MongoDB**:
    Ensure MongoDB is running locally or provide a valid MongoDB URI.
    To run locally, start command prompt as an Administrator and run
    ``` net start MongoDB
    Once it’s running, you can connect with:
    mongodb://localhost:27017/content-aggregator

5. **Run the application locally**:
    ``` npm run dev

6. ** Test the API using tools like Postman or curl to test the endpoints

**Endpoints**: 
    POST /articles: Create an article (title, content, author, optional summary).
    GET /articles: Retrieve paginated articles (query params: limit, page).
    GET /articles/:id: Retrieve a single article by ID.
    POST /users: Create a user (username, optional interests).
    POST /interactions: Record user interaction (userId, articleId, interactionType).
    GET /recommendations/:user_id: Get recommended articles for a user.

**Technical Choices**
    Express.js: Lightweight and flexible for building RESTful APIs.
    MongoDB: NoSQL database for flexible schema design, suitable for articles and interactions.
    TypeScript: Ensures type safety and better code maintainability.
    Hugging Face API: Used for automatic article summarization (stretch goal).
    Mongoose: Simplifies MongoDB interactions with schema validation.

**Stretch Goal**
    I implemented automatic summarization for articles using the Hugging Face Inference API (BART model). If no summary is provided in the POST /articles request, the API calls Hugging Face to generate a summary from the article content.

**Stretch Goal: Basic Recommendation Logic**:
    I implemented the GET /recommendations/:user_id endpoint, which recommends articles based on:
    - Interest Matching: Articles with tags that match the user’s listed interests (stored in the interests field of the User model). Articles the user has already interacted with are excluded.
    - Popularity Fallback: If fewer than 5 interest-based articles are found, the system supplements with popular articles (those with the most interactions, calculated via an aggregation pipeline).

    Approach: 
    - Fetch the user by user_id and their interests.
    - Exclude articles the user has interacted with (using Interaction model).
    - Query articles matching user interests (up to 5).
    - For remaining slots, use MongoDB aggregation to sort articles by interaction count (views/likes).
    - Combine results and return as recommendations.

    Challenges: 
    - Ensuring efficient queries for popularity (solved using MongoDB aggregation).
    - Handling cases where users have no interests or interactions (fallback to popularity).

    
**What I Would Do Next**:
    Authentication: Implement JWT-based authentication to secure endpoints.
    Validation: Add input validation using libraries like Joi or Zod.
    Testing: Write unit and integration tests using Jest.
    Caching: Use Redis to cache frequently accessed articles.
    Rate Limiting: Implement rate limiting to prevent abuse.
    Advanced Recommendations: Incorporate collaborative filtering or content-based filtering using embeddings from an NLP model.
    Analytics: Add endpoints to analyze user interactions (e.g., most liked articles).

## Testing Endpoints in Postman and the results
1. POST /users
    Purpose: Create a user profile with a username and optional interests.
    - Method: POST
    - URL: http://localhost:3000/users
    - Headers: 
        * Content-Type: application/json

    Request Body (JSON):
    {
        "username": "james",
        "interests": ["tech", "skuba diving"]
    }
    Expected Response (201 Created):
    {
    "username": "james",
    "interests": [
        "tech",
        "skuba diving"
    ],
    "_id": "68d06aaabf0e4a3f858ea1db",
    "createdAt": "2025-09-21T21:14:18.158Z",
    "__v": 0
    }
2. POST /articles
    - Method: POST
    - URL: http://localhost:3000/articles
    - Headers: 
        * Content-Type: application/json

    Request Body (JSON):
    {
        "title": "The Future of AI",
        "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
        "author": "Jane Smith",
        "tags": ["tech", "ai"]
    }
    Expected Response (201 Created):
    If API Key works:
    {
        "title": "The Future of AI",
        "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
        "author": "Jane Smith",
        "summary": "AI is revolutionizing industries with advancements in machine learning and NLP...",
        "tags": [
            "tech",
            "ai"
        ],
        "_id": "68d070faa39c1c5e5297e132",
        "createdAt": "2025-09-21T21:41:14.837Z",
        "__v": 0
    }
    If API Key Fails (with fallback):
    {
        "title": "The Future of AI",
        "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
        "author": "Jane Smith",
        "summary": "Summary unavailable",
        "tags": [
            "tech",
            "ai"
        ],
        "_id": "68d070faa39c1c5e5297e132",
        "createdAt": "2025-09-21T21:41:14.837Z",
        "__v": 0
    }

3. GET /articles
    - URL: http://localhost:3000/articles?limit=2&page=1
    - Method: GET
    - Expected Response (200):
    {
    "articles": [
        {
            "_id": "68d070faa39c1c5e5297e132",
            "title": "The Future of AI",
            "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
            "author": "Jane Smith",
            "summary": "Summary unavailable",
            "tags": [
                "tech",
                "ai"
            ],
            "createdAt": "2025-09-21T21:41:14.837Z",
            "__v": 0
        },
        {
            "_id": "68d07297a39c1c5e5297e134",
            "title": "Sports Technology Trends",
            "content": "Wearable devices and data analytics are revolutionizing sports training and performance analysis.",
            "author": "Mike Johnson",
            "summary": "Summary unavailable",
            "tags": [
                    "sports",
                    "tech"
                ],
                "createdAt": "2025-09-21T21:48:07.289Z",
                "__v": 0
            }
        ],
        "total": 2,
        "page": 1,
        "limit": 8
    }

4. GET /articles
    - URL: http://localhost:3000/articles/68d07297a39c1c5e5297e134
    - Method: GET
    - Expected Response (200):
    {
        "_id": "68d07297a39c1c5e5297e134",
        "title": "Sports Technology Trends",
        "content": "Wearable devices and data analytics are revolutionizing sports training and performance analysis.",
        "author": "Mike Johnson",
        "summary": "Summary unavailable",
        "tags": [
            "sports",
            "tech"
        ],
        "createdAt": "2025-09-21T21:48:07.289Z",
        "__v": 0
    }

5. POST /interactions
    - URL: http://localhost:3000/interactions
    - Method: POST
    - Headers: 
        * Content-Type: application/json
    Body:
    {
        "userId": "68d06aaabf0e4a3f858ea1db",
        "articleId": "68d07297a39c1c5e5297e134",
        "interactionType": "view"
    }
    Expected Response (201):
    {
        "userId": "68d06aaabf0e4a3f858ea1db",
        "articleId": "68d07297a39c1c5e5297e134",
        "interactionType": "view",
        "_id": "68d07510a39c1c5e5297e13d",
        "createdAt": "2025-09-21T21:58:40.687Z",
        "__v": 0
    }

6. GET /article/recommendations/:user_id
    - URL: http://localhost:3000/articles/recommendations/68d06aaabf0e4a3f858ea1db
    - Method: GET
    - Expected Response (200):
    {
    "recommendations": [
        {
            "_id": "68d06c28bf0e4a3f858ea1dd",
            "title": "The Future of AI",
            "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
            "author": "Jane Smith",
            "summary": "",
            "tags": [
                "tech",
                "ai"
            ],
            "createdAt": "2025-09-21T21:20:40.775Z",
            "__v": 0
        },
        {
            "_id": "68d06d709b039868f88f44f4",
            "title": "The Future of AI",
            "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
            "author": "Jane Smith",
            "summary": "",
            "tags": [
                "tech",
                "ai"
            ],
            "createdAt": "2025-09-21T21:26:08.812Z",
            "__v": 0
        },
        {
            "_id": "68d06e645efbaca70478de51",
            "title": "The Future of AI",
            "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
            "author": "Jane Smith",
            "summary": "",
            "tags": [
                "tech",
                "ai"
            ],
            "createdAt": "2025-09-21T21:30:12.705Z",
            "__v": 0
        },
        {
            "_id": "68d070faa39c1c5e5297e132",
            "title": "The Future of AI",
            "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
            "author": "Jane Smith",
            "summary": "Summary unavailable",
            "tags": [
                "tech",
                "ai"
            ],
            "createdAt": "2025-09-21T21:41:14.837Z",
            "__v": 0
        },
        {
                "_id": "68d06c28bf0e4a3f858ea1dd",
                "title": "The Future of AI",
                "content": "Artificial intelligence is transforming industries with advancements in machine learning and natural language processing. From autonomous vehicles to personalized recommendations, AI is reshaping the world.",
                "author": "Jane Smith",
                "summary": "",
                "tags": [
                    "tech",
                    "ai"
                ],
                "createdAt": "2025-09-21T21:20:40.775Z",
                "__v": 0
            }
        ]
    }

