package ru.asosh2.launcher;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.content.Intent;
import android.net.Uri;
import java.io.*;
public class MainActivity extends Activity {
 WebView w;
 public void onCreate(Bundle b){
 super.onCreate(b);w=new WebView(this);setContentView(w);
 WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);
 w.setWebViewClient(new WebViewClient(){
 public boolean shouldOverrideUrlLoading(WebView v,String url){
 if(url.startsWith("https://launcher.invalid/#"))return false;
 if(url.startsWith("https://kafeevbogdan347-ui.github.io/"))try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url)));}catch(Exception ignored){}
 return true;
 }});
 try{
 InputStream stream=getAssets().open("app.html");ByteArrayOutputStream data=new ByteArrayOutputStream();
 byte[] buf=new byte[4096];int n;while((n=stream.read(buf))!=-1)data.write(buf,0,n);stream.close();
 w.loadDataWithBaseURL("https://launcher.invalid/",data.toString("UTF-8"),"text/html","UTF-8",null);
 }catch(IOException ex){finish();}
 }
 public void onBackPressed(){if(w.canGoBack())w.goBack();else super.onBackPressed();}
}
