function codeFromCamera(value){
 if(!document.getElementById('liveText')||!modal.open)return
 let id=gtin(value)
 if(!id){liveText.textContent=value?'To nie jest kod produktu. Spróbuj ponownie.':'Skaner niedostępny. Sprawdź dostęp do aparatu, użyj galerii lub wpisz kod.';return}
 barcodeForm.elements.code.value=id
 searchCode(id)
}
