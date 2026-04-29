import { useEffect,useState } from "react"
import axiosInstance from "./axiosInstance"
import { list } from "postcss"

interface RandomData {
    data : string
}
export default function Alfabeth (){

    const [data, setData] = useState<string>()

    useEffect (()=>{
        const fetchingData = async () => {
            try{
                const list = await axiosInstance.get<RandomData>("/?num=10&len=32&upperalpha=on&unique=off&format=plain")
                
                setData(list.data)

            }catch(err){
                console.log(err)
            }
        }

        fetchingData()

    },[])

    const cleanText = data?.replace(/\s+/g, '') ?? ''

   const count = cleanText?.split('').reduce((acc: any, char) =>{
    acc[char] = (acc[char] ||0) + 1
    return acc
   }, {})

   
   const object = Object.entries(count)?.map(([key , value])=>{
    return {letter : key , amount: value}
   })
  
   const result = object.sort((a:any ,b:any) => {
    return a.letter.localeCompare(b.letter)
   })
   

    return (
        <>
        <div className="m-10">
            <h1>data : </h1>
            <span>{data}</span>

        </div>
        <div className="m-10">
            <h1>Hasil Pengurutan : </h1>
            {result.map((items: any)=>{
                return (

                    <h1>{items.letter} {items.amount}</h1>
                )
            })}

        </div>
        
        
        </>
    )
}