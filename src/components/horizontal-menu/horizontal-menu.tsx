import React, { useRef } from 'react';
import { usePrevious, useMeasure } from 'utils/hooks';
import { useSpring, animated } from 'react-spring';
import { Frame, Title, Content, Header, IconWrapper } from './horizontal-menu.style';

import { ArrowNext } from 'assets/icons/ArrowNext';
import { ArrowPrev } from 'assets/icons/ArrowPrev';
import { ButtonPrev, ButtonNext } from './horizontal-menu.style';
import * as Icons from 'assets/icons/category-icons';
import { useMedia } from 'utils/use-media';;

const Tree = React.memo(
  ({
    children,
    name,
    icon,
    isOpen,
    onClick,
    depth,
    defaultOpen = false,
  }: any) => {
    const previous = usePrevious(isOpen);
    const [bind, { height: viewHeight }] = useMeasure();
    const isMobile = useMedia('(max-width: 580px)');
    const { height, opacity, transform } = useSpring<any>({
      from: { height: 0, opacity: 0, transform: 'translate3d(20px,0,0)' },
      to: {
        height: isOpen ? viewHeight : 0,
        opacity: isOpen ? 1 : 0,
        transform: `translate3d(${isOpen ? 0 : 20}px,0,0)`,
      },
    });
    const Icon = icon ? Icons[icon] : depth === 'child' ? Icons['Minus'] : null;

    return (
    <Frame depth={depth} isOpen={isOpen}>
      <Header open={isOpen} depth={depth} className={depth} isMobile>
        {depth !== 'child' && ( <Title isOpen isMobile onClick={onClick}>{name}</Title> )}
      </Header>
    </Frame>
    );
  }
);

type Props = {
  className?: any;
  data: any;
  onClick: (slug: string, id?: string) => void;
  active: string | string[];
};
export const HorizontalMenu: React.FC<Props> = ({
  data,
  className,
  onClick,
  active,
}) => {

  const scrollRef = useRef(null);
    
    const scrollToLeft = (e) => {
      e.preventDefault();
      window.scrollTo({
        top:
          scrollRef.current.getBoundingClientRect().top + window.pageYOffset - 65,
        behavior: 'smooth',
      });
    };

    const scrollToRight = (e) => {
      e.preventDefault();
      window.scrollTo({
        top:
          scrollRef.current.getBoundingClientRect().top + window.pageYOffset - 65,
        behavior: 'smooth',
      });
    };

  const handler = (children) => {
      return children?.map((subOption) => {
        if (subOption.parent_id) return;
        if (!subOption.children) {
          return (
            <Tree
              key={subOption.name}
              name={subOption.name}
              icon={subOption.icon}
              depth="child"
              onClick={() => onClick(subOption.slug)}
              isOpen={active === subOption.slug}x
            />
          );
        }

        return (
          <Tree
            key={subOption.name}
            name={subOption.name}
            icon={subOption.icon}
            depth="parent"
            onClick={() => onClick(subOption.slug, subOption.id)}
            // onClick={() => subOption.children ? null : onClick(subOption.slug)}
            isOpen={
              active === subOption.slug ||
              subOption.children.some((item) => item.slug === active)
            }
          >
            <ButtonPrev onClick={(e) => scrollToLeft(e)}>
              <ArrowPrev />
            </ButtonPrev>
              {handler(subOption.children)}
            <ButtonNext onClick={(e) => scrollToRight(e)}>
                <ArrowNext />
              </ButtonNext>
          </Tree>
        );
      });
  };
  return <>{handler(data)}</>;
};
