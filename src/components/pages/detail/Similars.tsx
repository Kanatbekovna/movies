import { FC } from 'react';
import scss from './Similars.module.scss';

const Similars: FC = () => {
  return (
    <section className={scss.Similars}>
      <div className="container">
        <div className={scss.content}>
          Similars
        </div>
      </div>
    </section>
  );
};

export default Similars;