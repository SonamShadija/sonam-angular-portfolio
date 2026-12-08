import { Component, OnInit, AfterViewInit } from '@angular/core';
import { AnalyticsService } from 'src/app/services/analytics/analytics.service';

interface SocialLink {
  icon: 'linkedin' | '';
  label?: string;
  url: string;
  analyticsEvent: string;
  analyticsCategory: string;
  analyticsAction: string;
}

interface Credit {
  text: string;
  url: string;
  analyticsEvent: string;
  analyticsCategory: string;
  analyticsAction: string;
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})

export class FooterComponent {

  socialLinks: SocialLink[] = [
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/sonamshadija01',
      analyticsEvent: 'click_linkedin',
      analyticsCategory: 'footer',
      analyticsAction: 'linkedin'
    }
  ];

  emailLink: SocialLink = {
    icon: '',
    url: 'mailto:sonamshadija1@gmail.com',
    analyticsEvent: 'click_send_mail',
    analyticsCategory: 'footer',
    analyticsAction: 'email'
  };

  credits: Credit[] = [
    {
      text: 'Built with Angular',
      url: 'https://angular.dev/',
      analyticsEvent: 'click_angular_credit',
      analyticsCategory: 'footer',
      analyticsAction: 'click'
    },
    {
      text: 'Designed by Brittany Chiang',
      url: 'https://github.com/bchiang7/v4',
      analyticsEvent: 'click_github_portfolio_brittany',
      analyticsCategory: 'footer',
      analyticsAction: 'click'
    }
  ];

  constructor(
    public analyticsService: AnalyticsService
  ) { }

  handleAnalytics(event: string, category: string, action: string) {
    this.analyticsService.sendAnalyticEvent(event, category, action);
  }
}
