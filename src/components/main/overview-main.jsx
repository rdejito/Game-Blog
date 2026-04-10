import Image from "next/image";
import classes from "./overview-main.module.css";

function OverviewMain() {
  return (
    <>
      <div className={classes.feature}>
        <div className={classes.author}>
          <div className={classes.authorInfo}>
            <div className={classes.profile}></div>
            <h2>Fen</h2>
            <p>
              <span className={classes.bullet}>🟣</span>Deadlock Mastery
            </p>
            <div className={classes.links}>
              <ul>
                <li>[]</li>
                <li>[]</li>
                <li>[]</li>
                <li>[]</li>
              </ul>
            </div>
          </div>
          <div className={classes.description}>
            <article className={classes.article}>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim
                modi, doloremque tempore obcaecati vel reiciendis totam
                asperiores temporibus voluptas repellat? Unde qui vitae quis
                molestias perferendis excepturi vero eveniet exercitationem.
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Molestiae eos dignissimos laudantium cumque in architecto
                dolore. Corrupti ducimus similique molestiae quis assumenda
                aspernatur voluptate consequuntur, perspiciatis at sequi vitae
                amet? Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Explicabo alias debitis, at facilis illum odit autem, veniam
                aspernatur minima aliquid laudantium iure doloremque natus
                adipisci beatae nemo officiis accusantium fuga? Lorem ipsum
                dolor sit amet, consectetur adipisicing elit. Voluptatem aliquid
                id minima itaque ullam quas non iure voluptates magni
                consectetur, obcaecati quod. Aliquam eius culpa ullam in.
                Distinctio, doloremque natus!
              </p>
            </article>
          </div>
        </div>
        <div className={classes.imgContent}>
          <Image
            src="/images/valorant.png"
            alt="valorant"
            width={400}
            height={250}
          />
        </div>
      </div>
    </>
  );
}

export default OverviewMain;
