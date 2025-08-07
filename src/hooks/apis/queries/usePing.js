import { useQuery } from "@tanstack/react-query";
import { pingApi } from "../../../apis/ping";
export default function usePing(){
    const{isError,isLoading,data,error}=useQuery(
        {
            queryFn:pingApi,
            queryKey:'ping',
            staleTime:10000
            
        }
    )
    return {
        isError,
        isLoading,
        data,
        error
    }
        
}