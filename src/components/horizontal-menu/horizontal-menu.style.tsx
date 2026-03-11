import styled from 'styled-components';
import css from '@styled-system/css';
import { animated } from 'react-spring';
import { themeGet } from '@styled-system/theme-get';

export const Header = styled.header<any>(
  (props) =>
    css({
      fontSize: ['base'],
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'row',
      color:
        props.depth === 'parent'
          ? props.open
            ? '#FFFFFF'
            : 'text.bold'
          : props.open
          ? 'primary.regular'
          : 'text.regular',
      cursor: 'pointer',
      transition: '0.15s ease-in-out',

      '&:hover': {
        color: '#FFFFFF',
      },
    }),
  {
    padding: '5px 0',
    outline: 0,
  }
);

export const IconWrapper = styled.div<any>(
  (props) =>
    css({
      width: props.depth === 'child' ? 10 : 16,
      marginRight: props.depth === 'child' ? '8px' : 15,

      svg: {
        width: '100%',
        height: props.depth === 'child' ? '2px' : 'auto',
      },
    }),
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
  }
);


export const Title = styled.span<any>(
  (props) =>
    css({
      // whiteSpace: props.isMobile ? 'wrap' : 'nowrap',
      width: props.isMobile ? 'max-content' : 'auto',
      // color: props.isOpen ? '#FFFFFF' : themeGet('colors.text.bold', '#0D1136'),
    }),
  {
    textOverflow: 'ellipsis',
    verticalAlign: 'middle',
    overflow: 'hidden',
  }
);

export const Content = styled(animated.div)({
  willChange: 'transform, opacity, height',
  borderLeft: 0,
  overflow: 'hidden',

});

export const Frame = styled.div<any>(
  (props) =>
    css({
      marginBottom: 0,
      padding: '0 15px',
      display: 'flex',
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'center',
      // marginBottom: props.depth === 'parent' ? 15 : 10,
    }),
  {
    position: 'relative',
  }
);

export const ButtonPrev = styled('button')`
  height: 40px;
  width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${themeGet('colors.white', '#ffffff')};
  color: ${themeGet('colors.primary.regular', '#009E7F')};
  padding: 0;
  border-radius: 20px;
  box-shadow: ${themeGet('shadows.base', '0 3px 6px rgba(0, 0, 0, 0.16)')};
  border: 0;
  outline: 0;
  cursor: pointer;
  position: absolute;
  top: 50%;
  left: 40px;
  margin-top: -20px;
  z-index: 99;
`;

export const ButtonNext = styled('button')`
  height: 40px;
  width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: ${themeGet('colors.primary.regular', '#009E7F')};
  padding: 0;
  border-radius: 20px;
  box-shadow: ${themeGet('shadows.base', '0 3px 6px rgba(0, 0, 0, 0.16)')};
  border: 0;
  outline: 0;
  cursor: pointer;
  position: absolute;
  top: 50%;
  right: 40px;
  margin-top: -20px;
  z-index: 99;
`;

