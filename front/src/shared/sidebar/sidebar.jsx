import "./sidebar.css";
import { Link } from "react-router-dom";
import { useState , useEffect } from "react";
import { servicesService } from "../../services/services-service";
export const Sidebar = () => {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [price, setPrice] = useState(100);
    const [rating, setRating] = useState("");
    const [services, setServices] = useState([]);


    useEffect(() => {
  servicesService.getCategories()
    .then(data => console.log("CATEGORIES:", data))
    .catch(err => console.log("ERROR:", err));
}, []);


    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await servicesService.getCategories();
                setCategories(data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };
        fetchCategories();
    }, []);


    const applyFilters =  async() => {
        try{
            const data= await servicesService.getCategoryWithServices(
                selectedCategory
            )
            setServices(data);
        }catch(error){
            console.error("Error applying filters:", error);
        }
};
  return (
    <>
    <div className="sidebar">
      
      <div className="logo">
        SkillBridge
      </div>

      <ul className="menu">
        <li>
            <span className="category">CATEGORIES</span>
          <div className="custom-dropdown dropdown">

  <button
    className="dropdown-btn dropdown-toggle"
    type="button"
    data-bs-toggle="dropdown"
    aria-expanded="false"
  >
    {
        selectedCategory? categories.find(c => c.id == selectedCategory)?.name: "All Categories"
             }
  </button>

  <ul className="dropdown-menu custom-menu">
    {
        categories.map(category => {
            return (
                <li key={category.id} >
                    <button className="dropdown-item" 
                    onClick={() => setSelectedCategory(category.id)}
                    >
                        {category.name}
                    </button>
                </li>
            );
        })
    }

  </ul>
</div>
        </li>

        <li className="price-filter">
          <label for="customRange1" className="form-label">PRICE RANGE</label>
            <input type="range" className="form-range" min="0" max="1000" step="50" value={price} onChange={(e) => setPrice(e.target.value)}
            />
            <div className="price-value">{price}$</div>
        </li>


 <li className="rating-filter">

  <h4 className="filter-title">
    MINIMUM RATING
  </h4>

  {/* 4 Stars */}
  <div className="rating-option">
    <input
      type="radio"
      id="rating4"
      name="rating"
      value="4"
      checked={rating === "4"}
      onChange={(e) => setRating(e.target.value)}
    />

    <label htmlFor="rating4">
      ★★★★☆
      <span>& Up</span>
    </label>
  </div>

  {/* 3 Stars */}
  <div className="rating-option">
    <input
      type="radio"
      id="rating3"
      name="rating"
      value="3"
      checked={rating === "3"}
      onChange={(e) => setRating(e.target.value)}
    />

    <label htmlFor="rating3">
      ★★★☆☆
      <span>& Up</span>
    </label>
  </div>

  {/* 2 Stars */}
  <div className="rating-option">
    <input
      type="radio"
      id="rating2"
      name="rating"
      value="2"
      checked={rating === "2"}
      onChange={(e) => setRating(e.target.value)}
    />

    <label htmlFor="rating2">
      ★★☆☆☆
      <span>& Up</span>
    </label>
  </div>

  {/* 1 Star */}
  <div className="rating-option">
    <input
      type="radio"
      id="rating1"
      name="rating"
      value="1"
      checked={rating === "1"}
      onChange={(e) => setRating(e.target.value)}
    />

    <label htmlFor="rating1">
      ★☆☆☆☆
      <span>& Up</span>
    </label>
  </div>

  <button className="apply-btn" onClick={applyFilters}>
    Apply Filters
  </button>

</li>
    </ul>
</div>
</>
  );
};