import axios from 'axios';

export class SummarizationService {
  private apiUrl = 'https://api-inference.huggingface.co/models/facebook/bart-large-cnn';
  private apiKey = process.env.HUGGINGFACE_API_KEY || '';

  async summarize(content: string): Promise<string> {
    try {
      const response = await axios.post(
        this.apiUrl,
        { inputs: content, parameters: { max_length: 150, min_length: 50 } },
        { headers: { Authorization: `Bearer ${this.apiKey}` } }
      );
      return response.data[0].summary_text;
    } catch (error) {
      console.error('Summarization error:', error);
      return '';
    }
  }
}