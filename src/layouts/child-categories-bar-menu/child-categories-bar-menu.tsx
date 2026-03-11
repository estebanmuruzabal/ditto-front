import React from 'react';
import { ChildCategoriesNavLinks, ChildCategoryLink } from './child-categories-bar-menu.style';
import router from 'next/router';


type ChildCategoriesBarMenuProps = {
  className?: string;
  items?: any[];
  categorySelectedId?: string;
  onChildCategoryClick?: (slug: string, id?: string) => void;
};



const ChildCategoriesBarMenu: React.FunctionComponent<ChildCategoriesBarMenuProps> = ({
  className,
  items = [],
  categorySelectedId,
  onChildCategoryClick
}) => {

  const onlyChildCategories = items.filter((item) => item.parent_id === categorySelectedId);
  return (
    <ChildCategoriesNavLinks>
      {onlyChildCategories.map((item, index) => (
        <ChildCategoryLink
          // href={item.slug}
          // label={item.name}
          open={router?.query?.category === item.slug}
          onClick={() => onChildCategoryClick(item.slug, item.id)}
          // intlId={item.id}
          // dynamic={item.dynamic}
          key={index}
        >{item.name}</ChildCategoryLink>
      ))}
    </ChildCategoriesNavLinks>
  );
};

export default ChildCategoriesBarMenu;


// banner
// : 
// "images/grocery-default-image.png"
// children
// : 
// []
// icon
// : 
// "FruitsVegetable"
// id
// : 
// "65a358c8cc5db3c66b2512f4"
// name
// : 
// "Fruits"
// parent_id
// : 
// "6598d37092897810deee6725"
// slug
// : 
// "fruits"