package it.wuxuan.axiom;
import android.app.*;
import android.content.*;
import android.os.*;
import android.net.Uri;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;

public class MainActivity extends Activity {
 WebView w;
 ValueCallback<Uri[]> cb;
 String data;
 static final String HOST="appassets.androidplatform.net";
 public class Bridge{
  @JavascriptInterface public void write(String name,String text){
   if(!name.matches("Axiom\\.json|main\\.c|design\\.sv"))return;
   data=text;
   runOnUiThread(()->startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/octet-stream").putExtra(Intent.EXTRA_TITLE,name),2));
  }
 }
 public void onCreate(Bundle b){
  super.onCreate(b);
  w=new WebView(this);
  setContentView(w);
  if(Build.VERSION.SDK_INT>=35)w.setOnApplyWindowInsetsListener((v,i)->{android.graphics.Insets a=i.getInsets(android.view.WindowInsets.Type.systemBars()|android.view.WindowInsets.Type.ime()|android.view.WindowInsets.Type.displayCutout());v.setPadding(a.left,a.top,a.right,a.bottom);return i;});
  WebSettings s=w.getSettings();
  s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);
  w.addJavascriptInterface(new Bridge(),"AxiomLocal");
  w.setWebChromeClient(new WebChromeClient(){
   public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> call,FileChooserParams p){
    if(cb!=null)cb.onReceiveValue(null);cb=call;
    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE,true),1);return true;
   }
  });
  w.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
    Uri u=r.getUrl();
    if(HOST.equals(u.getHost())&&"https".equals(u.getScheme()))return false;
    if("https".equals(u.getScheme())&&r.isForMainFrame())try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ignored){}
    return true;
   }
   public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
    Uri u=r.getUrl(); String path=u.getPath();
    if(!HOST.equals(u.getHost())||path==null||path.contains(".."))return null;
    String p=path.equals("/")?"index.html":path.substring(1);
    String type=p.endsWith(".js")||p.endsWith(".mjs")?"application/javascript":p.endsWith(".css")?"text/css":p.endsWith(".wasm")?"application/wasm":p.endsWith(".html")?"text/html":p.endsWith(".svg")?"image/svg+xml":p.endsWith(".woff2")?"font/woff2":p.endsWith(".txt")?"text/plain":"application/octet-stream";
    try{return new WebResourceResponse(type,type.startsWith("text")||type.endsWith("javascript")?"UTF-8":null,getAssets().open(p));}catch(IOException e){return null;}
   }
  });
  w.loadUrl("https://"+HOST+"/index.html");
 }
 @Override public void onBackPressed(){
  if(w==null||isFinishing())return;
  w.evaluateJavascript("typeof window.back==='function'?window.back():'exit'",x->{
   if("\"exit\"".equals(x)&&!isFinishing())finishAndRemoveTask();
  });
 }
 @Override protected void onDestroy(){
  if(cb!=null){cb.onReceiveValue(null);cb=null;}
  if(w!=null){
   if(w.getParent() instanceof android.view.ViewGroup)((android.view.ViewGroup)w.getParent()).removeView(w);
   w.removeJavascriptInterface("AxiomLocal");w.stopLoading();w.destroy();w=null;
  }
  super.onDestroy();
 }
 protected void onActivityResult(int request,int result,Intent i){
  super.onActivityResult(request,result,i);
  if(request==1&&cb!=null){Uri[] a=null;
   if(result==RESULT_OK&&i!=null){ClipData c=i.getClipData();if(c!=null){a=new Uri[c.getItemCount()];for(int j=0;j<a.length;j++)a[j]=c.getItemAt(j).getUri();}else if(i.getData()!=null)a=new Uri[]{i.getData()};}
   cb.onReceiveValue(a);cb=null;
  }
  if(request==2&&result==RESULT_OK&&i!=null&&data!=null)try(OutputStream o=getContentResolver().openOutputStream(i.getData())){o.write(data.getBytes("UTF-8"));data=null;}catch(Exception e){Toast.makeText(this,"Salvataggio non riuscito",Toast.LENGTH_SHORT).show();}
 }
}
