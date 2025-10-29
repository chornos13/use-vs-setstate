import { useState, useEffect } from "react";
import { MessageContainer } from "./message.js";

function fetchMessage() {
  return new Promise((resolve, reject) =>
    setTimeout(() => resolve("risolf!!!"), 1000)
  );
}

export default function App() {
  const [messagePromise, setMessagePromise] = useState(null);
  const [show, setShow] = useState(false);
  function download() {
    setMessagePromise(fetchMessage());
    setShow(true);
  }

  if (show === 1) {
    return <MessageSetState />;
  } else if (show) {
    return <MessageContainer messagePromise={messagePromise} />;
  } else {
    return (
      <>
        <button onClick={download}>Download message use + suspense</button>
        <button
          onClick={() => {
            setShow(1);
          }}
        >
          Download message setState
        </button>
      </>
    );
  }
}

function MessageSetState() {
  const [data, setData] = useState();
  console.log(data);
  useEffect(() => {
    fetchMessage().then((message) => setData(message));
  }, []);

  if (!data) {
    return <p>⌛Downloading message...</p>;
  }

  return <p>Here is the message: {data}</p>;
}
