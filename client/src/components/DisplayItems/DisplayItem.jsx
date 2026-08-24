// import { useContext, useState } from "react";
// import "./DisplayItem.css";
// import { AppContext } from "../../context/AppContextProvider";
// import Item from "../Item/Item";
// import SearchBox from "../Searchbox/SearchBox";


// const DisplayItem= ({selectedCategory})=>{
// const {items}= useContext(AppContext);
// const [searchText,setSearchText]= useState("");

// const filterItems=items.filter((item)=>{
//     if(selectedCategory && item.categoryId != selectedCategory){
//         return false;
//     }
//     return item.name.toLowerCase().includes(searchText.toLowerCase());
// });
// return (
//     <div  className="p-3">
//     <div className="d-flex justify-content-between align-items-center mb-4">
//    <div></div>
//    <div>
//     <SearchBox onSearch={setSearchText} text={searchText}/>
//    </div>
//     </div>
//   <div className="row g-3">
//     {
//         filterItems.map((item,index)=>(
//             <div className="col-mid-4 col-sm-6" key={index}>
//                <item
//   itemName={item.name}
//   itemPrice={item.price}
//   itemImage={item.imgUrl}
//   itemId={item.itemId}
// />
//             </div>
//         ))
//     }

//   </div>

//     </div>
// )

// };
// export default DisplayItem;

import { useContext, useState } from "react";
import "./DisplayItem.css";
import { AppContext } from "../../context/AppContextProvider";
import Item from "../Item/Item";
import SearchBox from "../Searchbox/SearchBox";

const DisplayItem = ({ selectedCategory }) => {
  const { items } = useContext(AppContext);
  const [searchText, setSearchText] = useState("");

  const filterItems = items.filter((item) => {
    if (
      selectedCategory &&
      item.categoryId !== selectedCategory
    ) {
      return false;
    }

    return item.name
      ?.toLowerCase()
      .includes(searchText.toLowerCase());
  });

  return (
    <div className="p-3">

      {/* Search */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div></div>

        <div>
          <SearchBox
            onSearch={setSearchText}
            text={searchText}
          />
        </div>
      </div>

      {/* Items */}
      <div className="row g-3">
        {filterItems.length > 0 ? (
          filterItems.map((item) => (
            <div
              className="col-md-4 col-sm-6"
              key={item.itemId}
            >
              <Item
                itemName={item.name}
                itemPrice={item.price}
                itemImage={item.imgUrl}
                itemId={item.itemId}
              />
            </div>
          ))
        ) : (
          <div className="text-center mt-4">
            <p>No items found.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default DisplayItem;