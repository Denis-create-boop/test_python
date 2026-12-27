(function(root,factory){if(typeof module==='object')module.exports=factory();else root.Quiz=factory()})(globalThis,()=>{
 const raw=[
 ['Что вернёт выражение len([1, 2, 3])?',['2','3','4','Ошибка'],1,'len возвращает количество элементов списка.'],
 ['Какой тип у значения 3.14?',['int','str','float','bool'],2,'Число с дробной частью — float.'],
 ['Как создать пустой словарь?',['[]','()','{}','set()'],2,'Пустые фигурные скобки создают dict.'],
 ['Что выведет print(7 // 2)?',['3','3.5','4','Ошибка'],0,'// — деление с округлением вниз.'],
 ['Какое ключевое слово определяет функцию?',['func','def','function','lambda:'],1,'Обычная именованная функция определяется через def.'],
 ['Как добавить элемент в конец списка items?',['items.add(x)','items.push(x)','items.append(x)','items.put(x)'],2,'Метод append добавляет один элемент в конец списка.'],
 ['Что вернёт bool("")?',['True','False','None','Ошибка'],1,'Пустая строка является ложным значением.'],
 ['Какой оператор проверяет равенство значений?',['=','===','==','is'],2,'== сравнивает значения, is — идентичность объектов.'],
 ['Что означает выражение range(3)?',['1, 2, 3','0, 1, 2','0, 1, 2, 3','3'],1,'range останавливается перед указанной границей.'],
 ['Как обработать исключение?',['try / except','if / error','catch / finally','error / handle'],0,'try / except позволяет перехватить исключение.'],
 ['Какой из типов неизменяемый?',['list','dict','set','tuple'],3,'Кортеж нельзя изменить на месте.'],
 ['Что вернёт "abc"[1]?',['a','b','c','Ошибка'],1,'Индексация начинается с нуля.'],
 ['Как получить значение словаря без KeyError при отсутствии ключа?',['d.get(key)','d[key]','d.find(key)','d.pop(key)'],0,'get возвращает значение по умолчанию, если ключ отсутствует.'],
 ['Что получится у [x*x for x in range(3)]?',['[1, 4, 9]','[0, 1, 4]','[0, 2, 4]','[1, 2, 3]'],1,'Квадраты чисел 0, 1 и 2.'],
 ['Как импортировать модуль math?',['include math','use math','import math','require math'],2,'import загружает модуль.'],
 ['Что вернёт not True?',['True','False','None','1'],1,'not инвертирует логическое значение.'],
 ['Что вернёт set([1, 1, 2])?',['{1, 2}','{1, 1, 2}','[1, 2]','Ошибка'],0,'Множество содержит только уникальные элементы.'],
 ['Какой метод строки удаляет пробелы по краям?',['trim()','strip()','clear()','remove()'],1,'strip удаляет пробельные символы с начала и конца.'],
 ['Чему равно 2 ** 3?',['6','5','8','9'],2,'** возводит число в степень.'],
 ['Что вернёт list(range(2, 5))?',['[2, 3, 4]','[2, 3, 4, 5]','[0, 1]','[5, 4, 3]'],0,'Верхняя граница range не включается.']
 ];
 const bank=raw.map(([question,options,correct,explanation],id)=>({id,question,options,correct,explanation}));
 function start(rng=Math.random){const items=bank.slice();for(let i=items.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[items[i],items[j]]=[items[j],items[i]]}return {questions:items.slice(0,10),answers:[]}}
 function answer(state,index){if(state.answers.length>=state.questions.length||!Number.isInteger(index)||index<0||index>=state.questions[state.answers.length].options.length)return false;state.answers.push(index);return true;}
 function result(state){if(state.answers.length!==state.questions.length)return null;const review=state.questions.map((q,i)=>({...q,selected:state.answers[i],ok:state.answers[i]===q.correct}));const correct=review.filter(q=>q.ok).length;return {correct,wrong:review.length-correct,passed:correct===review.length,review};}
 return {bank,start,answer,result};
});
