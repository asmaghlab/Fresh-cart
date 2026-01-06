

import { CounterContext } from '../Context/CounterContext';
import Styles from './Products.module.css'
import { useContext } from 'react'


export default function Products() {
  let { setCounter } = useContext(CounterContext);

  function ChangeCounter() {
    setCounter((prev) => prev + 1);
  }

  return (
    <>
      <div className={Styles.container}>
        <h2 className='text-center'>Products</h2>
        <div className='text-center'>
          <button onClick={ChangeCounter} className='mybtn btn '>Add to Cart</button>
        </div>
      </div>
    </>
  );
}
