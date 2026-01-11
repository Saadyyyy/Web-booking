const formatCurrency=(n)=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n)
const hotels=[
{id:"H1",name:"Oasis Bandung",location:"Bandung",pricePerNight:450000,rating:4.4,roomsAvailable:8,image:"image/image.png",amenities:["Wi-Fi","Sarapan","Kolam Renang","Parkir"],description:"Hotel modern di pusat kota Bandung dekat mall dan kuliner."},
{id:"H2",name:"Sunset Bali Resort",location:"Bali",pricePerNight:820000,rating:4.7,roomsAvailable:5,image:"image/image copy.png",amenities:["Pantai","Wi-Fi","Spa","Bar"],description:"Resort tepi pantai dengan pemandangan sunset dan fasilitas lengkap."},
{id:"H3",name:"Jogja Heritage",location:"Yogyakarta",pricePerNight:320000,rating:4.1,roomsAvailable:12,image:"image/image copy 2.png",amenities:["Wi-Fi","Sarapan","Antar-Jemput","Laundry"],description:"Hotel bernuansa tradisional dekat Malioboro dan situs budaya."},
{id:"H4",name:"Skyline Jakarta",location:"Jakarta",pricePerNight:650000,rating:4.3,roomsAvailable:10,image:"image/image copy 3.png",amenities:["Wi-Fi","Gym","Restoran","Parkir"],description:"Akomodasi bisnis di pusat Jakarta dengan akses transportasi mudah."},
{id:"H5",name:"Lakeview Puncak",location:"Bogor",pricePerNight:280000,rating:3.8,roomsAvailable:6,image:"image/image copy 4.png",amenities:["Wi-Fi","Sarapan","Pemandangan Danau"],description:"Suasana sejuk pegunungan dengan pemandangan danau yang menenangkan."},
{id:"H6",name:"Marina Makassar",location:"Makassar",pricePerNight:540000,rating:4.2,roomsAvailable:7,image:"image/h.png",amenities:["Wi-Fi","Restoran","Pantai","Parkir"],description:"Dekat pantai Losari dengan restoran lokal populer."}
]
const q=document.getElementById("q")
const checkin=document.getElementById("checkin")
const checkout=document.getElementById("checkout")
const guests=document.getElementById("guests")
const price=document.getElementById("price")
const rating=document.getElementById("rating")
const searchBtn=document.getElementById("searchBtn")
const hotelList=document.getElementById("hotelList")
const resultsCount=document.getElementById("resultsCount")
const detail=document.getElementById("detail")
const detailClose=document.getElementById("detailClose")
const detailBook=document.getElementById("detailBook")
const detailName=document.getElementById("detailName")
const detailImage=document.getElementById("detailImage")
const detailLocation=document.getElementById("detailLocation")
const detailRating=document.getElementById("detailRating")
const detailPrice=document.getElementById("detailPrice")
const detailAvailability=document.getElementById("detailAvailability")
const detailAmenities=document.getElementById("detailAmenities")
const detailDescription=document.getElementById("detailDescription")
const booking=document.getElementById("booking")
const bookingClose=document.getElementById("bookingClose")
const bookingForm=document.getElementById("bookingForm")
const bookingHotel=document.getElementById("bookingHotel")
const roomType=document.getElementById("roomType")
const nights=document.getElementById("nights")
const fullName=document.getElementById("fullName")
const email=document.getElementById("email")
const phone=document.getElementById("phone")
const bookingSummary=document.getElementById("bookingSummary")
const confirm=document.getElementById("confirm")
const confirmBack=document.getElementById("confirmBack")
const confirmDetails=document.getElementById("confirmDetails")
const confirmProceed=document.getElementById("confirmProceed")
const payment=document.getElementById("payment")
const paymentBack=document.getElementById("paymentBack")
const paymentMethod=document.getElementById("paymentMethod")
const payNow=document.getElementById("payNow")
const success=document.getElementById("success")
const successCode=document.getElementById("successCode")
const successDone=document.getElementById("successDone")
let currentList=[...hotels]
let selectedHotel=null
let bookingData=null
const setPanel=(el,show)=>{el.hidden=!show}
const renderHotels=(list)=>{hotelList.innerHTML="";list.forEach(h=>{const card=document.createElement("div");card.className="card";const img=document.createElement("img");img.src=h.image;img.alt=h.name;const body=document.createElement("div");body.className="card-body";const title=document.createElement("div");title.className="card-title";title.textContent=h.name;const meta=document.createElement("div");meta.className="card-meta";meta.innerHTML=`<span>${h.location}</span>•<span>${formatCurrency(h.pricePerNight)}/malam</span>•<span>⭐ ${h.rating}</span>`;const avail=document.createElement("div");avail.className="card-meta";avail.textContent=`Tersedia ${h.roomsAvailable} kamar`;const actions=document.createElement("div");actions.className="card-actions";const btnDetail=document.createElement("button");btnDetail.className="btn";btnDetail.textContent="Lihat Detail";btnDetail.addEventListener("click",()=>openDetail(h));const btnBook=document.createElement("button");btnBook.className="btn primary";btnBook.textContent="Book Now";btnBook.addEventListener("click",()=>startBooking(h));actions.appendChild(btnDetail);actions.appendChild(btnBook);body.appendChild(title);body.appendChild(meta);body.appendChild(avail);body.appendChild(actions);card.appendChild(img);card.appendChild(body);hotelList.appendChild(card)});resultsCount.textContent=`${list.length} hotel ditemukan`}
const applyFilter=()=>{const text=q.value.trim().toLowerCase();const pr=price.value;const rt=rating.value;const list=hotels.filter(h=>{let ok=true;if(text){ok=ok&&(h.name.toLowerCase().includes(text)||h.location.toLowerCase().includes(text))}if(pr!=="all"){if(pr==="lt300")ok=ok&&(h.pricePerNight<300000);if(pr==="300-700")ok=ok&&(h.pricePerNight>=300000&&h.pricePerNight<=700000);if(pr==="gt700")ok=ok&&(h.pricePerNight>700000)}if(rt!=="all"){ok=ok&&(h.rating>=parseFloat(rt))}ok=ok&&(h.roomsAvailable>0);return ok});currentList=list;renderHotels(list)}
const openDetail=(h)=>{selectedHotel=h;detailName.textContent=h.name;detailImage.src=h.image;detailImage.alt=h.name;detailLocation.textContent=h.location;detailRating.textContent=`⭐ ${h.rating}`;detailPrice.textContent=`${formatCurrency(h.pricePerNight)}/malam`;detailAvailability.textContent=`Tersedia ${h.roomsAvailable} kamar`;detailAmenities.innerHTML=h.amenities.map(a=>`<span class="btn">${a}</span>`).join(" ");detailDescription.textContent=h.description;setPanel(detail,true);window.scrollTo({top:0,behavior:"smooth"})}
const startBooking=(h)=>{selectedHotel=h;setPanel(detail,false);setPanel(booking,true);bookingHotel.value=h.name;updateBookingSummary()}
const updateBookingSummary=()=>{const nightsVal=parseInt(nights.value||"1",10);const total=nightsVal*selectedHotel.pricePerNight;bookingSummary.textContent=`${formatCurrency(selectedHotel.pricePerNight)}/malam × ${nightsVal} = ${formatCurrency(total)}`}
searchBtn.addEventListener("click",applyFilter)
q.addEventListener("keydown",(e)=>{if(e.key==="Enter")applyFilter()})
price.addEventListener("change",applyFilter)
rating.addEventListener("change",applyFilter)
nights.addEventListener("input",updateBookingSummary)
detailClose.addEventListener("click",()=>setPanel(detail,false))
detailBook.addEventListener("click",()=>startBooking(selectedHotel))
bookingClose.addEventListener("click",()=>setPanel(booking,false))
bookingForm.addEventListener("submit",(e)=>{e.preventDefault();const data={hotel:selectedHotel,roomType:roomType.value,nights:parseInt(nights.value||"1",10),guest:{name:fullName.value,email:email.value,phone:phone.value}};bookingData=data;setPanel(booking,false);setPanel(confirm,true);renderConfirm()})
const renderConfirm=()=>{const t=bookingData.nights*bookingData.hotel.pricePerNight;confirmDetails.innerHTML=`<div class="summary"><div>${bookingData.hotel.name} • ${bookingData.hotel.location}</div><div>${bookingData.roomType}</div><div>${bookingData.nights} malam</div><div>Total: ${formatCurrency(t)}</div><div>Atas nama: ${bookingData.guest.name}</div><div>${bookingData.guest.email} • ${bookingData.guest.phone}</div></div>`}
confirmBack.addEventListener("click",()=>{setPanel(confirm,false);setPanel(booking,true)})
confirmProceed.addEventListener("click",()=>{setPanel(confirm,false);setPanel(payment,true)})
paymentBack.addEventListener("click",()=>{setPanel(payment,false);setPanel(confirm,true)})
payNow.addEventListener("click",()=>{const code=`BK-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;successCode.textContent=`Kode Booking: ${code} • Metode: ${paymentMethod.value}`;setPanel(payment,false);setPanel(success,true)})
successDone.addEventListener("click",()=>{setPanel(success,false);applyFilter();window.scrollTo({top:0,behavior:"smooth"})})
renderHotels(hotels)
