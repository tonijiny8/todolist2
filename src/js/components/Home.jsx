import TittleComponent from "./TittleComponent";
import InputComponent from "./InputComponent";


//create your first component
const Home = () => {
	
    return (
		<div className = "container">			
            <TittleComponent className= "MainTittle" text="todos" />
			<InputComponent/>
			


		</div>

        
    );
};

export default Home;

