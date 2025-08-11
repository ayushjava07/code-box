import {create} from "zustand";
const activeFileTabStore = create((set)=>{
    return{activeFileTab:null,
    setActiveFileTab:(path,value,extension)=>{
        set({
            activeFileTab:{
                path:path,
                value:value,
                extension:extension
            }
        })
    }}
})

export default activeFileTabStore