import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './component/Header';
import Card from './component/Card';

function App() {
  return (
    <div className="App">
      <Header></Header>
      <div className="d-flex p-5 gap-5"> 
        <Card></Card>
        <Card></Card>
        <Card></Card>
      </div>

    </div>
  );
}

export default App;
