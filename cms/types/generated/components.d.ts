import type { Schema, Struct } from '@strapi/strapi';

export interface SharedMilestone extends Struct.ComponentSchema {
  collectionName: 'components_shared_milestones';
  info: {
    displayName: '\u0412\u0435\u0445\u0430 \u0438\u0441\u0442\u043E\u0440\u0438\u0438';
    icon: 'calendar';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    year: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
  };
}

export interface SharedPoint extends Struct.ComponentSchema {
  collectionName: 'components_shared_points';
  info: {
    displayName: '\u041F\u0443\u043D\u043A\u0442';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
  };
}

export interface SharedSocialLinks extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: '\u0421\u043E\u0446\u0441\u0435\u0442\u0438';
    icon: 'share-alt';
  };
  attributes: {
    facebook: Schema.Attribute.String;
    instagram: Schema.Attribute.String;
    telegram: Schema.Attribute.String;
    youtube: Schema.Attribute.String;
  };
}

export interface SharedStaffMember extends Struct.ComponentSchema {
  collectionName: 'components_shared_staff_members';
  info: {
    displayName: '\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A \u043A\u0430\u0444\u0435\u0434\u0440\u044B';
    icon: 'user';
  };
  attributes: {
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    photo: Schema.Attribute.Media<'images'> &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }>;
    role: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
  };
}

export interface SharedValueItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_value_items';
  info: {
    displayName: '\u0426\u0435\u043D\u043D\u043E\u0441\u0442\u044C';
    icon: 'star';
  };
  attributes: {
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'shared.milestone': SharedMilestone;
      'shared.point': SharedPoint;
      'shared.social-links': SharedSocialLinks;
      'shared.staff-member': SharedStaffMember;
      'shared.value-item': SharedValueItem;
    }
  }
}
