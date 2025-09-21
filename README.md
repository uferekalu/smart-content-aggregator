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

**Technical Choices**
    Express.js: Lightweight and flexible for building RESTful APIs.
    MongoDB: NoSQL database for flexible schema design, suitable for articles and interactions.
    TypeScript: Ensures type safety and better code maintainability.
    Hugging Face API: Used for automatic article summarization (stretch goal).
    Mongoose: Simplifies MongoDB interactions with schema validation.

**Stretch Goal**
    I implemented automatic summarization for articles using the Hugging Face Inference API (BART model). If no summary is provided in the POST /articles request, the API calls Hugging Face to generate a summary from the article content.
    
**What I Would Do Next**:
    Authentication: Implement JWT-based authentication to secure endpoints.
    Validation: Add input validation using libraries like Joi or Zod.
    Testing: Write unit and integration tests using Jest.
    Caching: Use Redis to cache frequently accessed articles.
    Rate Limiting: Implement rate limiting to prevent abuse.
    Analytics: Add endpoints to analyze user interactions (e.g., most liked articles).

