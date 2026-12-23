const GOALS=["Long-term friendships","New to the city","Cafe hopping","Study groups","Dance partners","Running clubs","Business networking","Bike cruising","Cooking buddies","Gym partners","Football / sports buddies","Concert companions","Gaming buddies","Travelling"];
const INTERESTS=["Football & Sports","Music & Concerts","Movies & Web Series","Cafe Hopping","Travelling & Exploring","Gaming & Esports","Fitness & Gym","Dance & Art","Entrepreneurship & Startups","Photography & Content Creation","Food & Cooking","Books & Intellectual Discussions"];
const PLACES=["Kalkaji","Nehru Place","Greater Kailash","CR Park","Govindpuri","Okhla","Saket","South Extension","Lajpat Nagar"];
const PROFILES=`Aarav Sharma,23,0,0 10,0 5 6 1
Rohan Mehta,24,1,6 2,8 9 1 4
Aditya Verma,22,3,3 0,11 0 5 2
Kabir Malhotra,25,2,9 5,6 4 9 10
Arjun Singh,21,4,4 0,7 1 2 9
Vihaan Kapoor,24,6,6 2,8 11 9 4
Devansh Gupta,22,5,10 9,0 6 5 4
Ishaan Khanna,23,8,2 0,1 9 10 2
Siddharth Rao,26,0,6 3,8 11 9 1
Manav Bansal,22,3,12 10,5 0 2 1
Yash Thakur,24,1,5 9,6 4 10 9
Reyansh Sethi,21,6,4 11,7 1 9 2
Kunal Chawla,25,2,6 0,8 11 6 10
Pranav Mishra,23,4,3 10,11 0 5 2
Shaurya Jain,22,5,7 13,4 9 1 10
Dhruv Arora,24,8,9 2,6 10 1 5
Atharv Joshi,23,0,10 0,0 6 4 1
Harsh Vardhan,25,3,6 11,8 1 9 2
Nikhil Suri,22,1,3 9,11 6 5 8
Kartik Anand,24,6,2 7,10 4 9 1
Ananya Gupta,22,0,0 2,1 9 10 4
Aditi Sharma,23,1,6 3,8 11 9 1
Meera Kapoor,24,2,9 5,6 4 10 9
Riya Malhotra,21,3,4 11,7 1 2 9
Kavya Verma,25,6,6 2,8 11 4 10
Saanvi Rao,22,4,3 0,11 2 1 9
Ishita Bansal,23,5,9 5,6 7 4 1
Myra Khanna,21,8,2 11,1 10 9 2
Diya Sethi,24,0,6 0,8 11 1 4
Naina Chawla,22,1,4 0,7 9 1 10
Kiara Jain,23,6,9 2,6 10 4 11
Tanvi Mishra,25,3,3 6,11 8 9 2
Pihu Anand,21,4,4 11,7 1 5 2
Avni Thakur,24,2,5 0,6 4 9 10
Simran Kaur,23,5,2 7,4 10 1 9
Radhika Joshi,22,8,3 9,11 6 2 1
Navya Suri,24,0,6 11,8 1 9 4
Shanaya Mehta,21,1,2 0,10 2 1 7
Prisha Kapoor,23,6,5 9,6 4 9 11
Aashi Verma,22,3,10 0,0 5 1 2`.split("\n").map((l,i)=>{const[name,age,p,g,n]=l.split(",");return{id:i+1,name,age:+age,gender:i<20?"Male":"Female",location:PLACES[p],goals:g.split(" ").map(x=>GOALS[x]),interests:[...n.split(" ").map(x=>INTERESTS[x]),...(g.split(" ").includes("2")?[INTERESTS[3]]:[])]}});
