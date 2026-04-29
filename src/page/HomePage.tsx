import { useState } from "react";

export default function HomePage (){
  const initialData : [number,number] [] = [[6,2],[4,3],[5,1],[3,3],[1,1],[3,4],[1,2]]
  const [dominoes, setDominoes] = useState <[Number,Number] []> (initialData)

  // double number

  const filter = initialData.filter(([a , b])=> a === b)
  const doubled = filter.length

  // sort asc
   const onHandleAsc = () => {
    const asc = initialData.sort((a : any,b : any)=>{
      return (a[0]+a[1])-(b[0]+b[1])
    })

    setDominoes(asc)
   }

  //  sort (desc)
  const onHandleDesc = () => {
    const desc = initialData.sort((a : any,b : any)=>{
      return (b[0]+b[1])-(a[0]+a[1])
    })

    setDominoes(desc)
  }

  // flip

  const onHandleFlip = () => {
    const flip = [...dominoes].map((items : any)=>{
      return [items[1] , items[0]] as [number,number]
    })

    setDominoes(flip)
  }

  // reset
  const onHandleReset =() => {
    setDominoes(initialData)
  }
  


  return (
    <>
      <div className="w-5/6 m-10">
          <h1 className="text-3xl font-bold">Dominoes</h1>
          <div className="bg-gray-200 p-3 ">
            <h2 className="text-xl font-bold">Source</h2>
            <h2>{JSON.stringify(initialData)}</h2>            
          </div>
          <div className="bg-gray-200 p-3 mt-3">
            <h2 className="text-xl font-bold">Double numbers</h2>
            <h2>{doubled}</h2>            
          </div>
          <div className="flex flex-wrap gap-2">

              {[...dominoes].map((item :any, index)=>{
                  return (
                    
                  <div key={index}
                  className="flex flex-col items-center justify-center border-2 border-black h-20 w-6 mt-5">
                      <span>{item[0]}</span>
                      <span className="bg-black h-[2px] w-6 my-1"></span>
                      <span>{item[1]}</span>
                  </div>
                  );
              })}
          </div>

          <div className="flex flex-wrap mt-5 gap-2">
              <button onClick={onHandleAsc}
              className="text text-white bg-black px-4 py-2 border rounded-md ">SORT(ASC)</button>
              <button onClick={onHandleDesc}
               className="text text-white bg-black px-4 py-2 border rounded-md ">SORT(DESC)</button>
              <button  onClick={onHandleFlip}
              className="text text-white bg-black px-4 py-2 border rounded-md ">FLIP</button>
              <button onClick={onHandleReset}
               className="text text-white bg-black px-4 py-2 border rounded-md ">RESET</button>
          </div>
      </div>
    </>
  )
}