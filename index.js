const express = require('express');
const app = express();
const port = 3000;
const states =[
  {id:1, state:'John', governor: 'Seyi Makinde', population: '9.2million'},
  {id:2, state:'Abia', governor: 'Alex Otti', population: '4.8million'},
  {id:3, state:'Adamawa', governor: 'Ahmadu Fintiri', population: '4.5million'},
  {id:4, state:'Anambra', governor: 'Charles Soludo', population: '4.1million'},
  {id:5, state:'Bauchi', governor: 'Bala Mohammed ', population: '4.6million'},
  {id:6, state:'Benue', governor: 'Hyacinth Alia', population: '4.2million'},
  {id:7, state:'Borno', governor: 'Babagana Zulum', population: ''},
  {id:8, state:'Cross River', governor: ' Bassey Otu', population: '3.8million'},
  {id:9, state:'Delta', governor: 'Sheriff Oborevwori', population: '5.7million'},
  {id:10, state:'Edo', governor: 'Godwin Obaseki', population: '4.7million'},
  {id:11, state:'Enugu', governor: 'Peter Mbah', population: '3.3million'},
  {id:12, state:'Imo', governor: 'Hope Uzodinma', population: '5.3million'},
  {id:13, state:'Jigawa', governor: 'Umar Namadi', population: '4.3million'},
  {id:14, state:'Kaduna', governor: 'Uba Sani', population: '6.1million'},
  {id:15, state:'Kano', governor: ' Abba Kabir Yusuf', population: '9.4million'},
  {id:16, state:'Katsina', governor: ' Radda ', population: '5.8million'},
  {id:17, state:'Kebbi', governor: 'Nasir Idris', population: '4.4million'},
  {id:18, state:'Kogi', governor: 'Ike Ekweremadu', population: '2.8million'},
  {id:19, state:'Kwara', governor: 'Abdul Raheem Jibrin', population: '2.7million'},
  {id:20, state:'Lagos', governor: 'Babajide Sanwo-Olu', population: '15.9million'},


  // {id:1, state:'John', governor:30, gender: 'male'},
  // {id:2, name:'Jane', age:25, gender: 'female'},
  // {id:3, name:'Bob', age:35, gender: 'male'},
  // {id:4, name:'Alice', age:28, gender: 'female'},
  // {id:5, name:'Charlie', age:40, gender: 'male'},
  // {id:6, name:'Diana', age:32, gender: 'female'},
]

app.get('/states', (req, res) => {
  res.send(states)
})

app.get('/practice', (req, res) => {
  res.send('Hello webpage');
})

app.listen(port, () => {
  console.log('App listening on port 3000');
})
