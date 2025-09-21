import axios from "axios";

export class SummarizationService {
  private apiUrl =
    "https://api-inference.huggingface.co/models/facebook/bart-large-cnn";
  private apiKey = `${process.env.HUGGINGFACE_API_KEY}` || "";

  constructor() {
    if (!this.apiKey) {
      console.error("HUGGINGFACE_API_KEY is not set in environment variables");
    } else {
      console.log("HUGGINGFACE_API_KEY loaded successfully");
    }
  }

  async summarize(content: string): Promise<string> {
    try {
      const response = await axios.post(
        this.apiUrl,
        { inputs: content, parameters: { max_length: 150, min_length: 50 } },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data && response.data[0]?.summary_text) {
        return response.data[0].summary_text;
      }

      console.error("Unexpected response:", response.data);
      return "";
    } catch (error: any) {
      console.error("Summarization error:", error.response?.data || error.message);
      return "";
    }
  }
}
