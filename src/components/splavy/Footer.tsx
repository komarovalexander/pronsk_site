import React, { CSSProperties } from 'react';
import { footer, footerTop, footerLinks, logo, social, footerBottom } from '../../pages/splavy/splavy_detail.module.scss';

import logoImage from '../../images/Splav/logo.png';
import { scrollToId } from '../../utils';
import vk from '../../images/vk.svg';

const SplavyFooter = ({ scrollToRoutes, style }: { scrollToRoutes?: boolean; style?: CSSProperties }) => (
  <div
    className={footer}
    style={style}
  >
    <div className={footerTop}>
      <div>
        <img
          src={logoImage}
          className={logo}
          alt='Пронские сплавы логотип'
        />
      </div>
      <div className={footerLinks}>
        <a
          href='/splavy/#routes'
          onClick={
            scrollToRoutes
              ? (e) => {
                  scrollToId('#routes');
                  e.preventDefault();
                }
              : undefined
          }
        >
          Маршруты
        </a>
        <a href='/splavy/company/'>Организация корпоратива</a>
      </div>
      <div className={social}>
        <a
          href='https://vk.com/pronskie_splavy'
          target='_blank'
          title='ВКонтакте'
        >
          <img
            src={vk}
            alt='ВКонтакте'
          />
        </a>
      </div>
    </div>
    <div className={footerBottom}>
        <div>Сведения об организаторах:</div>
          <div>ИП Жуликов Павел Дмитриевич</div>
          <div>ИНН 621104030434</div>
          <div style={{ borderBottom: '1px solid white', marginBottom: 5, paddingBottom: 5 }}>ОГРН ИП 326620000021662</div>
          <div>ИП Комаров Константин Сергеевич</div>
          <div>ИНН 621104048199</div>
          <div>ОГРН ИП 323623400030082</div>
    </div>
  </div>
);

export default SplavyFooter;
