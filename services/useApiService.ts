import { useFetch } from '@/hooks/useFetch';
import { RagmanAssistant } from '@/types/assistant';

export interface GetAssistantsResponseProps {
  status: string;
  data: Object;
}

const useApiService = () => {
  const fetchService = useFetch();

  const getAssistants = 
    async () => {
      var data = await fetchService.get<GetAssistantsResponseProps>(`/api/assistants`, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return data.data as RagmanAssistant[];
    }
  

  return {
    getAssistants,
  };

};

export default useApiService;
