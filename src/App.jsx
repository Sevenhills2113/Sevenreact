

import PieChartDemo from './components/PieChartDemo'
import VerticalBarChart from './components/VerticalBarChat';

function App() {
  

  return (
    <>
       <div className='Container'>
        <div className='row'>
         <div className='card'>
          <div className='card-header'>
            
          </div>
          <div className='card-body' style={{display: 'flex', justifyContent: 'space-around'}}>
            <VerticalBarChart  />

            
             <PieChartDemo />
              <VerticalBarChart  />
          </div>

         </div>
        </div>

       </div>
     
    </>
  )
}

export default App;
