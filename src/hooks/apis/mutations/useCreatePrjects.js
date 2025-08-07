import {useMutation} from "@tanstack/react-query"
import { ProjectApi } from "../../../../src/apis/project"

export const useCreateProject=()=>{
    const {mutateAsync,isPending,isSuccess,error}=useMutation({
        mutationFn:ProjectApi,
        onSuccess:(data)=>{
            console.log("project created successfully",data);
        },
        onError:()=>{
            console.log("error occur while creating projects")
        }
    })
    return({
        isPending,
        isSuccess,
        error,
        createProjectMutation:mutateAsync
    })
}