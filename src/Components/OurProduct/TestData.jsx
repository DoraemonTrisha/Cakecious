// import React, { useEffect, useState } from "react";
// //import data from "../../new.json";
// import { showProductList } from "../../Redux/ProductSlice";
// import { useDispatch} from "react-redux";
// export default function Search() {
//     const dispatch = useDispatch();
//     useEffect(() => {
//         dispatch(showProductList());
//       }, []);
//   const [query, setQuery] = useState("");
//   console.log(query,"query")
//   return (
//     <>
//       <input
//         placeholder="Enter Post Title"
//         onChange={(event) => setQuery(event.target.value)}
//       />
//       {showProductList.item
//         .filter((post) => {
//           if (query === "") {
//             //if query is empty
          
//             return post;
//           } else if (post.title.toLowerCase().includes(query.toLowerCase())) {
//             //returns filtered array
//             return post;
//           }
//         })
//         .map((post, index) => (
//           <div className="box" key={index}>
//             <p>{post.title}</p>
//           </div>
//         ))}
//     </>
//   );
// }