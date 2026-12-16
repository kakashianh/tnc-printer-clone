const products=[
{id:1,brand:"Canon",name:"Máy in Laser đen trắng Canon LBP 6030 (In, A4, USB)",price:2739000,old:3630000,discount:891000,type:"laser",features:[],paper:["A4","A5"],use:["home","office"],specs:["In laser, A4","USB 2.0","600 x 600 dpi","18 trang/phút"],popular:1},
{id:2,brand:"HP",name:"Máy in HP LaserJet M211DW (9YF83A)",price:3890000,old:4290000,discount:400000,type:"laser",features:["wifi","duplex"],paper:["A4","A5"],use:["home","office"],specs:["In laser trắng đen","USB, Wi-Fi","600 x 600 dpi","Tối đa 29 ppm"],popular:2},
{id:3,brand:"Epson",name:"Máy in Epson EcoTank L1310 - In phun màu đơn năng",price:3090000,old:3290000,discount:200000,type:"ink",features:[],paper:["A4","A5"],use:["home","office"],specs:["In phun màu đơn năng","USB 2.0","5760 x 1440 dpi","11 ipm đen, 6 ipm màu"],popular:3},
{id:4,brand:"Canon",name:"Máy in Canon LBP6030B (In laser trắng đen đơn năng)",price:3090000,old:3960000,discount:870000,type:"laser",features:[],paper:["A4","A5"],use:["home","office"],specs:["In laser trắng đen","USB 2.0","600 x 600 dpi","18 ppm"],popular:4},
{id:5,brand:"HP",name:"Máy in HP Laser 108w (4ZB80A)",price:3290000,old:3490000,discount:200000,type:"laser",features:["wifi"],paper:["A4"],use:["home","office"],specs:["In laser trắng đen","USB 2.0, Wi-Fi","1200 x 1200 dpi","Lên đến 21 ppm"],popular:5},
{id:6,brand:"Brother",name:"Máy in Laser Brother DCP-B7640DW",price:5890000,old:6900000,discount:1010000,type:"laser",features:["wifi","duplex","multifunction"],paper:["A4","A5"],use:["office","business"],specs:["In, Scan, Copy","USB, Ethernet, Wi-Fi","1200 x 1200 dpi","34 trang/phút"],popular:6},
{id:7,brand:"HP",name:"Máy in HP Laser đen trắng 108a (4ZB79A)",price:2769000,old:2990000,discount:221000,type:"laser",features:[],paper:["A4"],use:["home","office"],specs:["In laser trắng đen","USB 2.0","1200 x 1200 dpi","20 ppm"],popular:7},
{id:8,brand:"Brother",name:"Máy in Laser Brother MFC-B7810DW",price:6690000,old:7200000,discount:510000,type:"laser",features:["wifi","duplex","multifunction"],paper:["A4","A5"],use:["office","business"],specs:["In, Scan, Copy, Fax","USB, Ethernet, Wi-Fi","1200 x 1200 dpi","34 trang/phút"],popular:8},
{id:9,brand:"Epson",name:"Máy in Epson L3210",price:3120000,old:3990000,discount:870000,type:"ink",features:["multifunction"],paper:["A4","A5"],use:["home","office"],specs:["In phun màu đa năng","USB","5760 x 1440 dpi","10 trang/phút"],popular:9},
{id:10,brand:"HP",name:"Máy in HP LaserJet MFP M236dw (9YF95A)",price:5590000,old:5790000,discount:200000,type:"laser",features:["wifi","duplex","multifunction"],paper:["A4","A5"],use:["office","business"],specs:["In, Scan, Copy","USB, Wi-Fi","600 x 600 dpi","29 trang A4/phút"],popular:10},
{id:11,brand:"Brother",name:"Máy in Brother HL-L2366DW",price:4269000,old:5290000,discount:1021000,type:"laser",features:["wifi","duplex"],paper:["A4","A5"],use:["office"],specs:["In laser trắng đen","USB, Wi-Fi","600 x 600 dpi","30 trang/phút"],popular:11},
{id:12,brand:"Pantum",name:"Máy in laser Pantum P2500W Wi-Fi",price:2190000,old:2590000,discount:400000,type:"laser",features:["wifi"],paper:["A4"],use:["home","office"],specs:["In laser trắng đen","USB, Wi-Fi","1200 x 1200 dpi","22 trang/phút"],popular:12}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let cart=0,visible=9,searchTerm="",activeBrand="all";
const money=n=>new Intl.NumberFormat("vi-VN").format(n)+"đ";
function checked(name){return $$('input[name="'+name+'"]:checked').map(x=>x.value)}
function filtered(){
 let list=products.filter(p=>{
  const brands=checked("brand"),price=$('input[name="price"]:checked')?.value||"all",features=checked("feature"),papers=checked("paper"),uses=checked("use"),types=checked("type");
  const priceOK=price==="all"||(price==="under3"&&p.price<3000000)||(price==="3to5"&&p.price>=3000000&&p.price<5000000)||(price==="5to8"&&p.price>=5000000&&p.price<=8000000)||(price==="over8"&&p.price>8000000);
  return (!brands.length||brands.includes(p.brand))&&(activeBrand==="all"||p.brand===activeBrand)&&priceOK&&features.every(f=>p.features.includes(f))&&(!papers.length||papers.some(x=>p.paper.includes(x)))&&(!uses.length||uses.some(x=>p.use.includes(x)))&&(!types.length||types.includes(p.type))&&(!searchTerm||(p.name+" "+p.brand+" "+p.specs.join(" ")).toLowerCase().includes(searchTerm));
 });
 const sort=$("#sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name,"vi"));
 return list;
}
function card(p){
 const specs=p.specs.slice(0,3).map(s=>"<p>• "+s+"</p>").join("");
 return '<article class="product-card"><span class="discount-label">TIẾT KIỆM '+money(p.discount)+'</span><div class="product-visual"><div class="printer-mini '+(p.features.includes("multifunction")?"paper":"")+'"><span></span><i></i><b></b></div></div><div class="product-brand">'+p.brand+'</div><h3>'+p.name+'</h3><div class="product-specs">'+specs+'</div><div class="product-price">'+money(p.price)+' <span class="old-price">'+money(p.old)+'</span></div><div class="vat">Giá đã bao gồm VAT</div><div class="product-actions"><button class="add-cart" data-add="'+p.id+'">🛒 Thêm giỏ</button><button class="compare-button" data-compare="'+p.id+'">So sánh</button></div></article>';
}
function render(){
 const list=filtered(),shown=list.slice(0,visible);
 $("#productGrid").innerHTML=shown.map(card).join("");
 $("#resultCount").textContent="Hiển thị "+shown.length+" / "+list.length+" sản phẩm";
 $("#emptyState").hidden=list.length>0;$("#loadMore").hidden=list.length<=visible;
 const tags=[...checked("brand"),...checked("feature"),...checked("paper"),...checked("use"),...checked("type")];
 $("#activeTags").innerHTML=tags.map(t=>'<span class="filter-tag">'+t+'</span>').join("");
}
function reset(){
 $$('input[type="checkbox"]').forEach(x=>x.checked=false);
 $('input[name="price"][value="all"]').checked=true;
 activeBrand="all";searchTerm="";visible=9;$("#searchInput").value="";
 $$(".brand-chip").forEach(x=>x.classList.toggle("selected",x.dataset.brand==="all"));render();
}
$$('input[type="checkbox"],input[name="price"]').forEach(x=>x.addEventListener("change",()=>{visible=9;render()}));
$$(".brand-chip").forEach(b=>b.addEventListener("click",()=>{activeBrand=b.dataset.brand;$$(".brand-chip").forEach(x=>x.classList.toggle("selected",x===b));visible=9;render()}));
$("#sortSelect").addEventListener("change",render);$("#clearFilters").addEventListener("click",reset);$("#resetEmpty").addEventListener("click",reset);
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=$("#searchInput").value.trim().toLowerCase();visible=9;render()});
$("#searchInput").addEventListener("input",e=>{if(!e.target.value){searchTerm="";render()}});
$("#loadMore").addEventListener("click",()=>{visible+=3;render()});
$("#productGrid").addEventListener("click",e=>{
 const add=e.target.closest("[data-add]"),compare=e.target.closest("[data-compare]");
 if(add){cart++;$("#cartCount").textContent=cart;toast("Đã thêm sản phẩm vào giỏ hàng!")}
 if(compare){const p=products.find(x=>x.id===Number(compare.dataset.compare));toast("Đã chọn so sánh: "+p.name)}
});
$("#cartButton").addEventListener("click",()=>toast(cart?"Giỏ hàng demo: "+cart+" sản phẩm":"Giỏ hàng của bạn đang trống"));
$("#categoryToggle").addEventListener("click",()=>{const menu=$("#categoryMenu"),open=menu.classList.toggle("open");$("#categoryToggle").setAttribute("aria-expanded",String(open))});
let toastTimer;
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
render();
