const groups={Animals:['Tiger,Lion,Leopard,Cheetah','Dog,Wolf,Fox,Jackal','Horse,Donkey,Zebra,Mule','Shark,Dolphin,Whale,Orca','Frog,Toad,Salamander,Newt','Eagle,Hawk,Falcon,Owl'],Food:['Pizza,Burger,Sandwich,Wrap','Rice,Noodles,Pasta,Couscous','Idli,Dosa,Uttapam,Pongal','Apple,Pear,Peach,Plum','Cake,Muffin,Cupcake,Brownie','Tea,Coffee,Cocoa,Milk'],Movies:['Actor,Director,Producer,Writer','Trailer,Teaser,Poster,Review','Comedy,Drama,Thriller,Horror','Cinema,Theatre,Studio,Set'],Places:['Beach,Desert,Island,Coast','Mountain,Hill,Valley,Plateau','School,College,University,Library','Airport,Station,Harbour,Terminal','Chennai,Madurai,Coimbatore,Salem'],Celebrities:['Rajinikanth,Kamal Haasan,Vijay,Ajith','Shah Rukh Khan,Salman Khan,Aamir Khan,Akshay Kumar','Taylor Swift,Adele,Beyonce,Rihanna'],Sports:['Cricket,Baseball,Softball,Hockey','Tennis,Badminton,Squash,Table tennis','Football,Rugby,Basketball,Volleyball','Running,Walking,Jogging,Sprinting'],Everyday:['Sun,Moon,Star,Planet','Train,Bus,Car,Taxi','Guitar,Piano,Violin,Flute','Gold,Silver,Copper,Bronze','Dream,Memory,Thought,Idea','Rain,Snow,Hail,Fog','Doctor,Nurse,Paramedic,Surgeon','Ocean,Lake,River,Pond']};
const suppliedPairs =
[
  {
    "category": "Food",
    "pair": [
      "Dosa",
      "Idli"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Food",
    "pair": [
      "Sambar",
      "Rasam"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Food",
    "pair": [
      "Pongal",
      "Upma"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Food",
    "pair": [
      "Appam",
      "Puttu"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Food",
    "pair": [
      "Idiyappam",
      "Parotta"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Food",
    "pair": [
      "Bisi bele bath",
      "Vangi bath"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Food",
    "pair": [
      "Hyderabadi biryani",
      "Dindigul biryani"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Food",
    "pair": [
      "Chettinad chicken",
      "Andhra chicken curry"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Food",
    "pair": [
      "Kerala sadya",
      "Tamil virundhu"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Food",
    "pair": [
      "Avial",
      "Kootu"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Food",
    "pair": [
      "Mysore pak",
      "Dharwad peda"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Food",
    "pair": [
      "Filter coffee",
      "Sukku coffee"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Food",
    "pair": [
      "Neer dosa",
      "Ragi dosa"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Food",
    "pair": [
      "Kuzhi paniyaram",
      "Maddur vada"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Food",
    "pair": [
      "Kerala banana chips",
      "Murukku"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Food",
    "pair": [
      "Pesarattu",
      "Adai"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Food",
    "pair": [
      "Hyderabadi haleem",
      "Malabar biryani"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Food",
    "pair": [
      "Puliyogare",
      "Lemon rice"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Food",
    "pair": [
      "Payasam",
      "Mysore pak"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Food",
    "pair": [
      "Kothu parotta",
      "Chilli parotta"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Places",
    "pair": [
      "Marina Beach",
      "Kovalam Beach"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Places",
    "pair": [
      "Meenakshi Temple",
      "Brihadeeswarar Temple"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Places",
    "pair": [
      "Mysore Palace",
      "Tipu Sultan Summer Palace"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Places",
    "pair": [
      "Hampi",
      "Badami"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Places",
    "pair": [
      "Ooty",
      "Kodaikanal"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Places",
    "pair": [
      "Munnar",
      "Wayanad"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Places",
    "pair": [
      "Kochi",
      "Thiruvananthapuram"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Places",
    "pair": [
      "Hyderabad Charminar",
      "Golconda Fort"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Places",
    "pair": [
      "Rameswaram",
      "Kanyakumari"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Places",
    "pair": [
      "Mahabalipuram",
      "Kanchipuram"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Places",
    "pair": [
      "Coorg",
      "Chikmagalur"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Places",
    "pair": [
      "Vijayawada",
      "Visakhapatnam"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Places",
    "pair": [
      "Sabarimala",
      "Guruvayur"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Places",
    "pair": [
      "Tirupati",
      "Srisailam"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Places",
    "pair": [
      "Hogenakkal Falls",
      "Athirappilly Falls"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Places",
    "pair": [
      "Nandi Hills",
      "Yercaud"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Places",
    "pair": [
      "Bengaluru",
      "Chennai"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Places",
    "pair": [
      "Thanjavur",
      "Madurai"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Places",
    "pair": [
      "Kozhikode",
      "Kannur"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Places",
    "pair": [
      "Pondicherry",
      "Karaikal"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Movies",
    "pair": [
      "Baahubali",
      "RRR"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Movies",
    "pair": [
      "Drishyam",
      "Drishyam 2"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Movies",
    "pair": [
      "Jai Bhim",
      "Soorarai Pottru"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Movies",
    "pair": [
      "Kantara",
      "777 Charlie"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Movies",
    "pair": [
      "Pushpa",
      "Ala Vaikunthapurramuloo"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Movies",
    "pair": [
      "Vikram",
      "Kaithi"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Movies",
    "pair": [
      "Master",
      "Leo"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Movies",
    "pair": [
      "Premam",
      "Bangalore Days"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Movies",
    "pair": [
      "Arjun Reddy",
      "Geetha Govindam"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Movies",
    "pair": [
      "KGF",
      "Salaar"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Movies",
    "pair": [
      "Mahanati",
      "Sita Ramam"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Movies",
    "pair": [
      "Eega",
      "Magadheera"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Movies",
    "pair": [
      "Aavesham",
      "Manjummel Boys"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Movies",
    "pair": [
      "Sivaji",
      "Enthiran"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Movies",
    "pair": [
      "Aparichitudu",
      "Robo"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Movies",
    "pair": [
      "Kumbalangi Nights",
      "Joji"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Movies",
    "pair": [
      "Thani Oruvan",
      "Ratsasan"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Movies",
    "pair": [
      "Sankarabharanam",
      "Swathi Muthyam"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Movies",
    "pair": [
      "Manichitrathazhu",
      "Bhramaram"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Movies",
    "pair": [
      "Ustad Hotel",
      "Charlie"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "A. R. Rahman",
      "Ilaiyaraaja"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "M. S. Subbulakshmi",
      "K. J. Yesudas"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "R. K. Narayan",
      "Kuvempu"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "C. V. Raman",
      "S. Chandrasekhar"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "A. P. J. Abdul Kalam",
      "Vikram Sarabhai"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "S. S. Rajamouli",
      "Mani Ratnam"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "Sridevi",
      "Savithri"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "K. R. Narayanan",
      "A. P. J. Abdul Kalam"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "M. F. Husain",
      "Raja Ravi Varma"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "Basavanna",
      "Narayana Guru"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "Periyar E. V. Ramasamy",
      "C. N. Annadurai"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "P. T. Usha",
      "K. S. Chithra"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "N. T. Rama Rao",
      "M. G. Ramachandran"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "K. S. Ashwath",
      "Dr. Rajkumar"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "Girish Karnad",
      "Vijay Tendulkar"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "M. S. Swaminathan",
      "Verghese Kurien"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "Rukmini Devi Arundale",
      "Balasaraswati"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "S. P. Balasubrahmanyam",
      "K. J. Yesudas"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "K. Viswanath",
      "Balu Mahendra"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Famous Personalities",
    "pair": [
      "Anandamayi Ma",
      "Ramana Maharshi"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "P. V. Sindhu",
      "Saina Nehwal"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Mithali Raj",
      "Harmanpreet Kaur"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Anil Kumble",
      "Javagal Srinath"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Rahul Dravid",
      "V. V. S. Laxman"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "M. S. Dhoni",
      "Ravichandran Ashwin"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Sania Mirza",
      "Leander Paes"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Viswanathan Anand",
      "Koneru Humpy"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "P. T. Usha",
      "Anju Bobby George"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "D. Gukesh",
      "Praggnanandhaa"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Sunil Chhetri",
      "Bhaichung Bhutia"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Mary Kom",
      "Nikhat Zareen"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "S. Sreesanth",
      "Irfan Pathan"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Robin Uthappa",
      "Gautam Gambhir"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Dinesh Karthik",
      "Wriddhiman Saha"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "B. Sai Praneeth",
      "Kidambi Srikanth"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Ashwini Ponnappa",
      "Jwala Gutta"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Dhanraj Pillay",
      "P. R. Sreejesh"
    ],
    "difficulty": "Easy"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Vijay Amritraj",
      "Rohan Bopanna"
    ],
    "difficulty": "Medium"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "S. P. Sethuraman",
      "Aravindh Chithambaram"
    ],
    "difficulty": "Hard"
  },
  {
    "category": "Sportspersons",
    "pair": [
      "Joshna Chinappa",
      "Dipika Pallikal"
    ],
    "difficulty": "Easy"
  }
];
export const categories=[...new Set([...Object.keys(groups),...suppliedPairs.map(x=>x.category)])];
const baseLibrary=Object.entries(groups).flatMap(([category,sets])=>sets.flatMap(set=>{const a=set.split(',');return a.flatMap((x,i)=>a.slice(i+1).map((y,j)=>({category,pair:[x,y],difficulty:['Hard','Medium','Easy'][Math.min(j,2)]})));}));
const pairKey=x=>x.map(v=>v.toLocaleLowerCase()).sort().join('|');
const existing=new Set(baseLibrary.map(x=>pairKey(x.pair)));
export const library=[...baseLibrary,...suppliedPairs.filter(x=>{const k=pairKey(x.pair);if(existing.has(k))return false;existing.add(k);return true;})];
