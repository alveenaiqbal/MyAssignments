export const Renderlist = () => {
   const arr = [1,2,3,4,5,6,7]

   return <div>
    <ul> {
        
    arr.map((num) => {
        return <li>{num}</li>
    }
   )
} </ul>
   </div>
}

