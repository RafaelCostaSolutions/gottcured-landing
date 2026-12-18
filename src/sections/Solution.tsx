export default function Solution(){

    const titles = ["Planejamento, gerenciamento e decisão", "Tecnologia que supera", "Software e hardware, soluções multicamadas"]

    return(
       <section id="solucoes">
           <h2> Soluções sofisticadas</h2>
           <div> {titles.map((title) => (
            <h3 key={title}>{title}</h3>
           ))}</div>
        </section>
    )
}