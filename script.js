<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN">
<html>
<head>
	<meta http-equiv="content-type" content="text/html; charset=windows-1252"/>
	<title></title>
	<meta name="generator" content="LibreOffice 7.1.3.2 (Windows)"/>
	<meta name="created" content="2025-10-26T15:56:49.675000000"/>
	<meta name="changed" content="2025-10-26T17:06:27.447000000"/>
	<style type="text/css">
		@page { size: 21cm 29.7cm; margin: 2cm }
		p { margin-bottom: 0.25cm; line-height: 115%; background: transparent }
		a:link { color: #000080; so-language: zxx; text-decoration: underline }
		a:visited { color: #800000; so-language: zxx; text-decoration: underline }
	</style>
</head>
<body lang="fr-FR" link="#000080" vlink="#800000" dir="ltr"><p style="margin-bottom: 0cm; line-height: 100%">
function showSection(id) {</p>
<p style="margin-bottom: 0cm; line-height: 100%">  const sections =
document.querySelectorAll(&quot;main section&quot;);</p>
<p style="margin-bottom: 0cm; line-height: 100%"> 
sections.forEach(section =&gt; section.style.display = &quot;none&quot;);</p>
<p style="margin-bottom: 0cm; line-height: 100%"> 
document.getElementById(id).style.display = &quot;block&quot;;</p>
<p style="margin-bottom: 0cm; line-height: 100%">}</p>
<p style="margin-bottom: 0cm; line-height: 100%"><br/>

</p>
<p style="margin-bottom: 0cm; line-height: 100%">function
openModal(img) {</p>
<p style="margin-bottom: 0cm; line-height: 100%">  const modal =
document.getElementById(&quot;modal&quot;);</p>
<p style="margin-bottom: 0cm; line-height: 100%">  const modalImg =
document.getElementById(&quot;modal-img&quot;);</p>
<p style="margin-bottom: 0cm; line-height: 100%"> 
modal.style.display = &quot;block&quot;;</p>
<p style="margin-bottom: 0cm; line-height: 100%">  modalImg.src =
img.src;</p>
<p style="margin-bottom: 0cm; line-height: 100%">}</p>
<p style="margin-bottom: 0cm; line-height: 100%"><br/>

</p>
<p style="margin-bottom: 0cm; line-height: 100%">function
closeModal() {</p>
<p style="margin-bottom: 0cm; line-height: 100%"> 
document.getElementById(&quot;modal&quot;).style.display = &quot;none&quot;;</p>
<p style="margin-bottom: 0cm; line-height: 100%">}</p>
</body>
</html>