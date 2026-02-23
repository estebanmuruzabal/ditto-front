import React from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FormattedMessage } from 'react-intl';
import { useQuery } from '@apollo/react-hooks';
import Sticky from 'react-stickynode';
import { Scrollbars } from 'react-custom-scrollbars';
import Popover from 'components/popover/popover';
import { ArrowDropDown } from 'assets/icons/ArrowDropDown';
import { CategoryIcon } from 'assets/icons/CategoryIcon';
import { useLocale } from 'contexts/language/language.provider';
import { useAppState } from 'contexts/app/app.provider';
import {
  SidebarMobileLoader,
  SidebarLoader,
} from 'components/placeholder/placeholder';
import {
  CategoryWrapper,
  TreeWrapper,
  PopoverHandler,
  PopoverWrapper,
  SidebarWrapper,
  RequestMedicine,
} from './categories-bar-menu.style';

import { TreeMenu } from 'components/tree-menu/tree-menu';

import { GET_CATEGORIES } from 'graphql/query/category.query';

import { REQUEST_MEDICINE_MENU_ITEM } from 'site-settings/site-navigation';
import { HorizontalMenu } from 'components/horizontal-menu/horizontal-menu';

type CategoriesBarMenuProps = {
  deviceType: {
    mobile: string;
    tablet: string;
    desktop: boolean;
  };
  type: string;
  setCategorySelected?: (category: string) => void;
  onCategoryClick?: (slug: string, id: string) => void;
};

const CategoriesBarMenu: React.FC<CategoriesBarMenuProps> = ({
  deviceType: { mobile, tablet, desktop },
  type,
  onCategoryClick
}) => {
  const router = useRouter();
  const { data, loading } = useQuery(GET_CATEGORIES, {
    variables: { 
     type: router.query.type
     },
  });
  const { pathname, query } = router;
  
  const selectedQueries = query.category;

  const { isRtl } = useLocale();

  const isSidebarSticky = useAppState('isSidebarSticky');

  if (!data || loading) {
    if (mobile || tablet) {
      return <SidebarMobileLoader />;
    }
    return <SidebarLoader />;
  }

  return (
    <CategoryWrapper>
      {/* <PopoverWrapper>
        <Popover
          handler={
            <PopoverHandler>
              <div>
                <CategoryIcon />
                <FormattedMessage id="selectYourCategoryId" defaultMessage="Select your Category" />
              </div>
              <div>
                <ArrowDropDown />
              </div>
            </PopoverHandler>
          }
          className="category-popover"
          content={
            <>
              {type === 'medicine' && (
                <Link href={REQUEST_MEDICINE_MENU_ITEM.href}>
                  <RequestMedicine>
                    <FormattedMessage
                      id={REQUEST_MEDICINE_MENU_ITEM.id}
                      defaultMessage={REQUEST_MEDICINE_MENU_ITEM.defaultMessage}
                    />
                  </RequestMedicine>
                </Link>
              )}
              <HorizontalMenu
                data={data?.categories?.items}
                onClick={onCategoryClick}
                active={selectedQueries}
              />
            </>
          }
        />
      </PopoverWrapper> */}

      <SidebarWrapper>
        <Sticky enabled={isSidebarSticky} top={type === 'medicine' ? 89 : 110}>
          {type === 'medicine' && (
            <Link href={REQUEST_MEDICINE_MENU_ITEM.href}>
              <RequestMedicine>
                <FormattedMessage
                  id={REQUEST_MEDICINE_MENU_ITEM.id}
                  defaultMessage={REQUEST_MEDICINE_MENU_ITEM.defaultMessage}
                />
              </RequestMedicine>
            </Link>
          )}

          <Scrollbars
            universal
            autoHide
            autoHeight
            autoHeightMax={688}
            renderView={(props) => (
              <div
                {...props}
                style={{
                  ...props.style,
                  marginLeft: isRtl ? props.style.marginRight : 0,
                  marginRight: isRtl ? 0 : props.style.marginRight,
                }}
              />
            )}
          >
            <TreeWrapper>
              <HorizontalMenu
                data={data?.categories?.items}
                onClick={onCategoryClick}
                active={selectedQueries}
              />
            </TreeWrapper>
          </Scrollbars>
        </Sticky>
      </SidebarWrapper>
    </CategoryWrapper>
  );
};

export default CategoriesBarMenu;
