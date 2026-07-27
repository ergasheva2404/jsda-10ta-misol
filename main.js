console.log(true+!undefined == 2*!!(`${9999999 * !false}`));/*1) undefined=0
                                                              2) !! -> booleanga o'tkazadi
                                                              3) backtickni va gulli qavs ichida amal bajarib ketsa bo'ladi
                                                              4) stringni ichi bo'sh bo'lsa 0ga teng, bo'lmasa 1ga
                                                              Xulosa: 1+1=2*1 -> true
                                                              */ 
console.log(null * !undefined ==false); /*1) null doim false ni qaytaradi
                                          2) ! -> bir marta teskari aylantiradi javobni
                                           Xulosa: 0*1 = 0 -> true
                                         */ 
console.log(+['hello'] == +undefined); /* + -> boshqa bir typeni numberga o'tkazish uchun
                                          Xulosa: harflarni ham, undefined qiymatini ham numberga aylantirib bo'lmaydi (NaN)
                                          NaN ni NaNga tenglasa false qaytaradi

                                          */
console.log((12&&0)+1 == (Boolean(-0)+(false || true))); /* 1) && bitta false ko'rdimi natija false bo'ladi.
                                                            2) || bitta true ko'rdimi natija true bo'ladi
                                                            Xulosa: 0+1 = 0+1
                                                         */
console.log(Boolean(({a:10}*5)*99) == Boolean(({a:10}*5)*99)) /* buni uncha tushunmadim, 
                                                               tushunganim bo'yicha a:10-> harfni number ga bolib bolmaydi, javob NaN bo'sa,,
                                                               Bolean(NaN)= Boolean(NaN) -> true
                                                                */
console.log(({a:10}*5)*99 == ({a:10}*5)*99) /* xuddi tepadagidek, lekin boolen bo'lmasa NaN=NaN -> false qaytadi */  

console. log(' hello' ==='hello ')         /* === -> qiymat tipini ham, ichidagi qiymatni o'zini ham tekshiradi tengligini
                                             Xulosa:false(probellar joylashuvi) */  

console.log(null * 9999 >= +(null/9999 * !undefined)) /* null=0. Xulosa 0=0 -> true */  
console. log((+'hello' || 1) + null == !false && undefined || !true || false)  /* 1+0 == 0 yoki 0 yoki 0 -> false*/       
console.log((Boolean(0+ false) >= false) && (true + Boolean(-99) < -(false-99) ) ) /* (0+0 >=0) && (1+0 < 99) -> true && true=true */   

/*           Uyga vazifa
1. Ikkta  son berilgan a va b sonlari, shu ikkta sonni o'zaro o'rin almashtiring
masalan a = 12, b = 20 console.log(a,b) ni chiqarganizda, natija  20 12. chiqsin */

let a=12
let b=20
let a1=a
a=b
b=a1
console.log(a, b);
;

