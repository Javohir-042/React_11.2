import { FaCamera, FaCoffee, FaMusic} from "react-icons/fa";

const Main = () => {
    return (
      <div>
        <div className="icons">
          <div className="card">
            <div className="coffee">
              <FaCoffee size={50} color="white" />
            </div>
            <p>Food</p>
          </div>
          
          <div className="card">
            <div className="coffee">
              <FaMusic size={50} color="white" />
            </div>
            <p>Music</p>
          </div>

          <div className="card">
            <div className="coffee">
              <FaCamera size={50} color="white" />
            </div>
            <p>Film</p>
          </div>
        </div>
        <p className="paragrf">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nihil debitis voluptatum dicta eveniet quas corrupti? Expedita enim ex repudiandae nostrum nam voluptas accusamus, dolorum qui cupiditate excepturi nisi ad quae!
        </p>
      </div>
    );
};

export default Main;