import React from 'react'
import usePing from './hooks/apis/queries/usePing'

const App = () => {
  const {data,isLoading}=usePing();
  if(isLoading){
    return(
      <div>
        <h1>loading</h1>
      </div>
    )
  }
  if(data){return (
    <div>{data.message}</div>
  )}
}

export default App