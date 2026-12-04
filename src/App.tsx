import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  const [alertVisible, setAlertVisible] =useState(false);

  return (
    <div>
      <ListGroup
        items={items}
        heading="Cities"
        onSelectItem={handleSelectItem}
      />
      {alertVisible && (
        <Alert onClose={() => {
          setAlertVisible(false);
        }}>
          My <span>alert</span>
        </Alert>
      )}
      <Button onClick={() => {
        setAlertVisible(true);
      }}>
        My Button
      </Button>
    </div>
  );
}

export default App;
