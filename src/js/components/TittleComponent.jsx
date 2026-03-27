import "./TittleComponent.css"


function TittleComponent (props) {
    return (
        <h1 className= {props.className}> {props.text}</h1>
    );
}

export default TittleComponent;