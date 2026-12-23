// 1) Supabase project URL এবং anon key নিচে বসাও (README দেখো)
const SUPABASE_URL = "PASTE_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "PASTE_SUPABASE_ANON_KEY";

const $ = (id) => document.getElementById(id);
let client = null, userId = null, nickname = "", channel = null, pollTimer = null;
const welcome = $("welcome"), chat = $("chat"), messages = $("messages");

$("nickname").addEventListener("input", validate);
$("rules").addEventListener("change", validate);
function validate(){ $("enter").disabled = !$("nickname").value.trim() || !$("rules").checked; }

$("enter").addEventListener("click", async () => {
  nickname = $("nickname").value.trim().replace(/[<>]/g,"").slice(0,20);
  if (!nickname) return;
  if (!configured()) return alert("চ্যাট চালু করতে আগে README-এর Supabase সেটআপ শেষ করতে হবে।");
  $("enter").disabled = true;
  try {
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const {data,error} = await client.auth.signInAnonymously();
    if(error) throw error;
    userId = data.user.id;
    const {error: profileError} = await client.from("profiles").upsert({id:userId,nickname});
    if(profileError) throw profileError;
    welcome.classList.add("hidden"); chat.classList.remove("hidden");
    await loadMessages();
    channel = client.channel("public-room").on("postgres_changes",{event:"INSERT",schema:"public",table:"messages"},payload=>render(payload.new)).subscribe();
    pollTimer = setInterval(loadMessages,8000);
  } catch(e) { alert("চ্যাটে প্রবেশ করা যায়নি। সেটআপ ও ইন্টারনেট সংযোগ পরীক্ষা করো."); console.error(e); }
  finally { $("enter").disabled = false; }
});
function configured(){return SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE_") && !SUPABASE_ANON_KEY.includes("PASTE_");}
async function loadMessages(){
  const {data,error}=await client.from("messages").select("id,user_id,nickname,body,created_at").order("created_at",{ascending:true}).limit(100);
  if(error)return; messages.innerHTML=""; if(!data.length){messages.innerHTML='<div class="empty">স্বাগতম! প্রথম বার্তা লিখে পরিচয় দাও—ব্যক্তিগত তথ্য ছাড়া।</div>';return;} data.forEach(render);
}
function render(m){
  if(messages.querySelector(`[data-id="${m.id}"]`))return;
  const empty=messages.querySelector(".empty");if(empty)empty.remove();
  const el=document.createElement("div");el.className="msg"+(m.user_id===userId?" mine":"");el.dataset.id=m.id;
  const meta=document.createElement("div");meta.className="meta";meta.textContent=m.nickname||"Guest";
  const body=document.createElement("div");body.className="body";body.textContent=m.body;
  el.append(meta,body);messages.append(el);messages.scrollTop=messages.scrollHeight;
}
$("sendForm").addEventListener("submit",async e=>{
  e.preventDefault();const body=$("messageInput").value.trim();if(!body||!client)return;
  $("messageInput").value="";
  const {error}=await client.from("messages").insert({user_id:userId,nickname,body});
  if(error){alert("বার্তা পাঠানো যায়নি।");$("messageInput").value=body;}
});
$("report").addEventListener("click",async()=>{
  const reason=prompt("কী ধরনের সমস্যা হয়েছে? (ব্যক্তিগত তথ্য লিখবে না)");
  if(!reason||!client)return;
  const {error}=await client.from("reports").insert({reporter_id:userId,reason:reason.slice(0,300)});
  alert(error?"রিপোর্ট পাঠানো যায়নি।":"রিপোর্ট পাঠানো হয়েছে। ধন্যবাদ।");
});
$("leave").addEventListener("click",async()=>{
  if(channel)await client.removeChannel(channel);if(pollTimer)clearInterval(pollTimer);
  if(client)await client.auth.signOut();userId=null;client=null;chat.classList.add("hidden");welcome.classList.remove("hidden");
});