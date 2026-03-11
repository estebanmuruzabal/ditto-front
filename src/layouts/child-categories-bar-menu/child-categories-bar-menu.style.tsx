import styled, { keyframes } from 'styled-components';
import { themeGet } from '@styled-system/theme-get';
import css from '@styled-system/css';
const Fade = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

export const ChildCategoriesNavLinks = styled.div`
    display: flex;
    width: fit-content;
    position: relative;
    background-color: ${(props) => props.color || '#87c087'};
    border-radius: ${themeGet('radii.base', '2px')};
    border-width: 1px;
    border-style: hidden;
    border-color: ${(props) => props.color || '#e4f4fc'};
    animation: ${Fade} 0.3s ease-in-out;
    min-width: 100%;
    margin: 0px 2px;
`;

export const ChildCategoryLink = styled.header<any>(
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
            ? 'primary.regular'
            : 'text.bold'
          : props.open
          ? '#FFFFFF'
          : '#0D1136',
      cursor: 'pointer',
      transition: '0.15s ease-in-out',

      '&:hover': {
        color: '#FFFFFF',
      },
    }),
  {
    padding: '5px 15px',
    outline: '0px',
    width: '100%',
    justifyContent: 'center',
    position: 'relative',
  }
);

// export const ChildCategoryLink = styled.div`
//     padding: 0 15px;
//     display: flex;
//     flex-direction: row;
//     width: 100%;
//     justify-content: center;
//     position: relative;
// `;


export const RequestMedicine = styled.span`
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  padding-left: 50px;
  background-color: ${themeGet('colors.primary.regular', '#009e7f')};
  font-size: calc(${themeGet('fontSizes.base', '15px')} - 1px);
  font-weight: ${themeGet('fontWeights.bold', '700')};
  color: ${themeGet('colors.white', '#ffffff')};
  cursor: pointer;

  @media (max-width: 990px) {
    justify-content: center;
    padding: 0;
    border-radius: ${themeGet('radii.base', '6px')};
  }
`;

export const SidebarWrapper = styled.div`
  padding: 45px 0px;
  padding-top: 35px;
  padding-right: 0;

  @media (max-width: 1199px) {
    padding: 40px 0px;
    padding-right: 0;
  }

  @media (max-width: 990px) {
    // display: none;
    padding: 0;
  }
`;

export const CategoryWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const TreeWrapper = styled.div`
  // padding-left: 50px;
  // padding-right: 20px;
  display: flex;
  width: 100%;
  position: relative;
  background-color: ${(props) => props.color || 'white'};
  border-radius: ${themeGet('radii.base', '6px')};
  border-width: 2px;
  border-style: solid;
  border-color: ${(props) => props.color || '#e4f4fc'};
`;

export const PopoverHandler = styled.div`
  font-size: calc(${themeGet('fontSizes.base', '15px')} - 1px);
  font-weight: ${themeGet('fontWeights.bold', '700')};
  color: ${themeGet('colors.text.bold', '#0D1136')};
  display: flex;
  align-items: center;
  justify-content: space-between;

  > div {
    display: flex;
    align-items: center;
    &:first-child {
      flex-grow: 1;
      svg {
        margin-right: 10px;
      }
    }
    &:last-child {
      color: ${themeGet('colors.text.regular', '#77798c')};
    }
  }
`;

export const Loading = styled.div`
  width: 100%;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: calc(${themeGet('fontSizes.base', '15px')} - 1px);
  color: ${themeGet('colors.text.bold', '#0D1136')};
`;
