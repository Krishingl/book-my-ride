import './App.css'
import  {useState} from 'react';
import { jsPDF } from "jspdf";
function App(){
    
      const [citiesSource,setCitiesSource]=useState([
        "   Select Source    ", 
    "Mumbai",
  "Delhi",
  "Bengaluru",
  "Kolkata",
  "Chennai",
  "Hyderabad",
  "Ahmedabad",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Varanasi",
  "Indore",
  "Surat",
  "Chandigarh",
  "Kochi",
  "Mysuru",
  "Agra",
  "Panaji (Goa)",
  "Bhopal"])
     const [destination,setDestination]=useState([
        "Select Destination", 
    "Mumbai",
  "Delhi",
  "Bengaluru",
  "Kolkata",
  "Chennai",
  "Hyderabad",
  "Ahmedabad",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Varanasi",
  "Indore",
  "Surat",
  "Chandigarh",
  "Kochi",
  "Mysuru",
  "Agra",
  "Panaji (Goa)",
  "Bhopal"])
   const[sourceCity,setSourceCity]=useState('');
   const[destinationCity,setDestinationCity]=useState('')

  const[name ,setName]= useState('')
  const[aadhar,setAadhar]= useState('')
  const[mobile,setMobile]=useState('')
  const[mail,setMail]=useState('')
 const[date,setDate]=useState('')



function downloadTicket(){

  if(sourceCity==''|| destinationCity==''){
     alert("source and destination city cannot be empty!!!")
  }
 else
  if(name!='' && aadhar!='' && mobile!='' && mail!='')
  {

       const doc = new jsPDF();
            doc.text("BookMyRide",90, 20)

            doc.text("Passenger Details", 30, 30)
            doc.text(`Name: ${name}`, 30, 40)
            doc.text(`Mobile: ${mobile}`, 30, 50)
            doc.text(`Email: ${mail}`, 30, 60)
             doc.text(`Age: ${aadhar}`, 30, 70)
            

            doc.text("Journey Details",30, 90)
            doc.text(`Source: ${sourceCity}`,30, 100)
            doc.text(`Destination: ${destinationCity}`, 30,110)
            doc.text(`Date: ${date}`,30,120)

            doc.save("ticket.pdf");




  }else{
    alert("Please Fill all the details");
  }

}

  return(
    <>
    <header id='header'><img src="logo.png" width="200px" alt="" /><h1>BOOK MY RIDE</h1></header>
    
     <div  id="main">
             <h2>Book Your Ticket Now </h2>
            
                   <div className='source'>
    <img src='busIn.png'></img>
                         
                    
  <select value={sourceCity} onChange={(e)=>setSourceCity(e.target.value)}>
                      {
                      
                        citiesSource.map((city,index)=> (
               <option key={index}>{city} </option>
                        )
                        )
                
}
 </select>                
   
                   </div>
                
                  
                   <div className='desti'>
    <img src='busOut.png'></img>
                     <select value={destinationCity}  onChange={(e)=>setDestinationCity(e.target.value)}>
                        {
                      
                        destination.map((city,index)=> (
               <option key={index}>{city}</option>
                        )
                        )
                
}


                     </select>
   
                   </div>
<div id='dateDiv'> 
  <img src='date.png' height="60px" width></img>
   <input id="date" type="date" value={date}  onChange={(event)=>setDate(event.target.value)}  min={new Date().toISOString().split("T")[0]} />
</div>

     </div>
     <div  id='pDetails'>
       
         

        <table>
            <thead><h3>Enter Persnol Details : </h3></thead>
            
            <tr>
            <th><img src="user.png" alt="user" height="40px"/></th><td><input type='text' placeholder='Enter Full Name' onChange={(event)=>setName(event.target.value)}></input></td>
          </tr>
           <tr>
            <th><img src="aadhar.png" alt="aadhar" height="40px"/></th><td><input type='number' placeholder='Enter Aadhar Number' onChange={(event)=>setAadhar(event.target.value)}></input></td>
          </tr>
           <tr>
            <th><img src="mobile.png" alt="mobile number" height="40px"/></th><td><input type='number' placeholder='Enter Mobile Number'onChange={(event)=>setMobile(event.target.value)}></input></td>
          </tr>
           <tr>
            <th><img src="mail.png" alt="email" height="40px"/></th><td><input type='mail' placeholder='Enter Email Number'onChange={(event)=>setMail(event.target.value)}></input></td>
          </tr>
          


        
              <button  onClick={downloadTicket}>Download Ticket</button>


          
          </table>      
          
                    
            
           
     </div>
    
    
    </>
  )
}
export default App;