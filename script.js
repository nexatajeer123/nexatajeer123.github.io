const products=[
{name:"سماعات بلوتوث لاسلكية",cat:"إلكترونيات",price:149,old:299,desc:"صوت نقي وباس قوي، بطارية حتى 30 ساعة، مقاومة للعرق ومريحة طوال النهار.",img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600"},
{name:"ساعة ذكية رياضية",cat:"إلكترونيات",price:199,old:399,desc:"شاشة كبيرة، كتقيس نبض القلب والخطوات والنوم، وكتوصلك بإشعارات الهاتف.",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"},
{name:"حذاء رياضي عصري",cat:"ملابس",price:249,old:449,desc:"خفيف ومريح للمشي والجري، نعل مرن وتصميم عصري كيليق مع كلشي.",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
{name:"عطر فاخر 100ml",cat:"الجمال",price:179,old:320,desc:"ريحة فاخرة كتدوم طوال النهار، مناسب للرجال والنساء، قارورة 100ml.",img:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"},
{name:"هاتف ذكي 128GB",cat:"هواتف",price:1499,old:1999,desc:"ذاكرة 128GB، كاميرا واضحة، بطارية كبيرة وشاشة سريعة، مع ضمان سنة.",img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"},
{name:"خلاط كهربائي للمطبخ",cat:"المنزل",price:229,old:379,desc:"محرك قوي كيخلط العصائر والشوربات في ثواني، وساهل في التنظيف.",img:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600"},
{name:"حقيبة ظهر أنيقة",cat:"ملابس",price:159,old:279,desc:"جيوب كثيرة للهاتف والحاسوب، خامة مقاومة للماء ومريحة على الظهر.",img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"},
{name:"نظارات شمسية",cat:"الجمال",price:89,old:169,desc:"حماية UV400، إطار خفيف وتصميم عصري كيليق مع جميع الوجوه.",img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600"}];
const slides=[
{t:"تخفيضات كبيرة حتى -50%",s:"منتجات أصلية وأثمنة مناسبة حتى لباب دارك",bg:"linear-gradient(135deg,#f68b1e,#dc2626)"},
{t:"🚚 التوصيل مجاني فوق 300 درهم",s:"اطلب دابا وخلّص غير ملي يوصلك الطلب",bg:"linear-gradient(135deg,#16a34a,#0f766e)"},
{t:"🎟️ كود NEXA10 = -10%",s:"استعمل الكود في السلة وربح تخفيض إضافي",bg:"linear-gradient(135deg,#7c3aed,#db2777)"}];
let cart={},activeCat="الكل",promoOff=0,slide=0;
function showSlide(){let h=document.getElementById("hero"),s=slides[slide];h.style.background=s.bg;
h.innerHTML="<h1>"+s.t+"</h1><p>"+s.s+"</p><div class='dots'>"+slides.map((_,i)=>"<span class='"+(i==slide?"on":"")+"'></span>").join("")+"</div>";
slide=(slide+1)%slides.length;}
showSlide();setInterval(showSlide,3000);
const cats=["الكل",...new Set(products.map(p=>p.cat))];
document.getElementById("cats").innerHTML=cats.map(c=>"<button class='"+(c==activeCat?"active":"")+"' onclick=\"setCat('"+c+"')\">"+c+"</button>").join("");
function setCat(c){activeCat=c;document.querySelectorAll(".cats button").forEach(b=>b.classList.toggle("active",b.innerText==c));render();}
function render(){let q=document.getElementById("search").value.trim();
let list=products.map((p,i)=>({...p,i})).filter(p=>(activeCat=="الكل"||p.cat==activeCat)&&p.name.includes(q));
document.getElementById("products").innerHTML=list.map(p=>{let off=Math.round((1-p.price/p.old)*100);
return "<div class='card'><div class='badge'>-"+off+"%</div><img src='"+p.img+"' onclick='showDetail("+p.i+")'><div class='info'><h3 onclick='showDetail("+p.i+")'>"+p.name+"</h3><div class='stars'>★★★★★ (120)</div><div class='price'>"+p.price+" درهم</div><div class='old'>"+p.old+" درهم</div><button class='add' onclick='add("+p.i+")'>🛒 زيد للسلة</button><button class='buy' onclick='buy("+p.i+")'>⚡ اشري دابا</button></div></div>";}).join("");
document.getElementById("empty").innerText=list.length?"":"ما لقينا حتى منتج بهاد الاسم 🔍";}
function showDetail(i){let p=products[i],off=Math.round((1-p.price/p.old)*100);
document.getElementById("detail").innerHTML="<img class='big' src='"+p.img+"'><h2 style='margin-top:15px'>"+p.name+"</h2><div class='stars'>★★★★★ (120 تقييم)</div><p class='desc'>"+p.desc+"</p><p>✅ متوفر &nbsp; 🚚 توصيل 24-48 ساعة<br>💵 الدفع عند الاستلام &nbsp; ↩️ إرجاع خلال 7 أيام</p><div class='price' style='font-size:28px'>"+p.price+" درهم <span class='old'>"+p.old+" درهم</span> <span style='color:#16a34a;font-size:16px'>(-"+off+"%)</span></div><button class='add' onclick='add("+i+")'>🛒 زيد للسلة</button><button class='buy' onclick='buy("+i+")'>⚡ اشري دابا</button><button class='close' onclick=\"closeBox('detailBox')\">إغلاق</button>";
openBox("detailBox");}
function add(i){cart[i]=(cart[i]||0)+1;update();alert("تزاد للسلة ✅");}
function buy(i){cart={};cart[i]=1;update();closeBox("detailBox");openBox("cartBox");}
function change(i,d){cart[i]+=d;if(cart[i]<=0)delete cart[i];update();}
function removeItem(i){delete cart[i];update();}
function subtotal(){return Object.keys(cart).reduce((s,i)=>s+products[i].price*cart[i],0);}
function discount(){return Math.round(subtotal()*promoOff);}
function delivery(){let s=subtotal()-discount();return s==0?0:(s>=300?0:29);}
function total(){return subtotal()-discount()+delivery();}
function applyPromo(){let code=document.getElementById("promo").value.trim().toUpperCase();
if(code=="NEXA10"){promoOff=0.10;document.getElementById("promoMsg").innerHTML="<p class='free' style='margin-top:8px'>✅ تطبق التخفيض: -10%</p>";}
else{promoOff=0;document.getElementById("promoMsg").innerHTML="<p style='color:#dc2626;margin-top:8px;font-weight:bold'>❌ هاد الكود ما صحيحش</p>";}
update();}
function update(){document.getElementById("count").innerText=Object.values(cart).reduce((a,b)=>a+b,0);
let keys=Object.keys(cart);
document.getElementById("items").innerHTML=keys.length?keys.map(i=>{let p=products[i];
return "<div class='cartItem'><div class='row'><b>"+p.name+"</b><b>"+p.price*cart[i]+" درهم</b></div><div class='row' style='margin-top:10px'><div class='qty'><button onclick='change("+i+",1)'>+</button><b>"+cart[i]+"</b><button onclick='change("+i+",-1)'>−</button></div><button class='del' onclick='removeItem("+i+")'>🗑️ حذف</button></div></div>";}).join(""):"<p style='text-align:center;padding:20px'>السلة خاوية</p>";
let d=delivery();
document.getElementById("bill").innerHTML="<div class='row'><span>المجموع الفرعي</span><span>"+subtotal()+" درهم</span></div>"
+(discount()?"<div class='row free'><span>تخفيض NEXA10</span><span>-"+discount()+" درهم</span></div>":"")
+"<div class='row'><span>التوصيل</span><span>"+(d==0&&subtotal()>0?"<span class='free'>مجاني 🎉</span>":d+" درهم")+"</span></div>"
+(subtotal()>0&&d>0?"<p style='color:#ea580c;font-size:14px'>زيد "+(300-(subtotal()-discount()))+" درهم ويولي التوصيل مجاني</p>":"")
+"<div class='row final'><span>المجموع الكلي</span><span>"+total()+" درهم</span></div>";}
function sendOrder(){if(!Object.keys(cart).length)return alert("السلة خاوية، زيد شي منتج أولاً 🛒");
let name=document.getElementById("name").value.trim(),phone=document.getElementById("phone").value.trim();
let city=document.getElementById("city").value.trim(),address=document.getElementById("address").value.trim();
if(!name||!phone||!city||!address)return alert("عمّر الاسم والهاتف والمدينة والعنوان أولاً ✍️");
let lines=Object.keys(cart).map(i=>"- "+products[i].name+" × "+cart[i]+" : "+(products[i].price*cart[i])+" درهم");
let text="سلام، طلب جديد من NEXATAJEER 🛒\n\nالاسم: "+name+"\nالهاتف: "+phone+"\nالمدينة: "+city+"\nالعنوان: "+address+"\n\nالمنتجات:\n"+lines.join("\n")+"\n\nالمجموع الفرعي: "+subtotal()+" درهم"+(discount()?"\nتخفيض NEXA10: -"+discount()+" درهم":"")+"\nالتوصيل: "+(delivery()==0?"مجاني":delivery()+" درهم")+"\nالمجموع الكلي: "+total()+" درهم";
window.open("https://wa.me/212659734060?text="+encodeURIComponent(text),"_blank");}
function openBox(id){document.getElementById(id).style.display="block";}
function closeBox(id){document.getElementById(id).style.display="none";}
render();update();
