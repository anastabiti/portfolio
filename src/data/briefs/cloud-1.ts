import type { ProjectBrief } from './index';

export const cloud1: ProjectBrief = {
  slug: 'cloud-1',
  title: 'cloud-1',
  lead: 'Automated deployment of a WordPress site to AWS: Ansible creates the server, installs Docker and brings up Nginx with HTTPS, WordPress and MariaDB, ready to use without a single manual step.',
  meta: [
    { label: 'My role', value: 'Ansible, containers, deploy' },
    { label: 'Team', value: '2 developers' },
    { label: 'Validated', value: 'Apr 2025' },
    { label: 'Workload', value: '100 h' },
  ],

  overview: [
    'cloud-1 takes the Inception project, a WordPress stack in Docker, and moves it to a real cloud server with automation. The deployment must run without manual steps, and the site must keep its data and come back on its own after a reboot.',
    'I automated it with Ansible: one playbook creates the EC2 instance, a second one configures it and starts the containers.',
  ],
  stack: ['Ansible', 'AWS EC2', 'Docker', 'Docker Compose', 'Nginx', 'WordPress', 'PHP-FPM', 'MariaDB', 'OpenSSL', 'WP-CLI'],

  contribution:
    'I wrote 50 of the 56 commits: the server configuration, the containers and the deployment. My teammate worked with me on the EC2 provisioning playbook.',
  parts: [
    {
      title: 'Provisioning on AWS',
      text: 'An Ansible playbook that creates the server itself, built together with my teammate.',
      points: [
        'Creates an EC2 instance with its key pair, security group, image and region taken from variables',
        'Waits until SSH answers, then writes the new public IP into the inventory for the next playbook',
      ],
    },
    {
      title: 'Server configuration with roles',
      text: 'Five Ansible roles that turn a fresh Ubuntu server into a running site.',
      points: [
        'common installs Docker Engine and the Compose plugin from Docker’s signed APT repository',
        'database and wordpress ship each service’s build files and create the data directories on the host',
        'deploy builds and starts the stack, then nginx pushes the final config into the running container and reloads it',
      ],
    },
    {
      title: 'Three containers',
      text: 'Nginx, WordPress and MariaDB with Docker Compose, each in its own container.',
      points: [
        'Nginx is the only entry point, on ports 80 and 443, and passes PHP requests to WordPress’s PHP-FPM over FastCGI',
        'The database and the WordPress files live on the host, so data survives rebuilds and reboots',
        'Every container restarts automatically when the server boots',
      ],
    },
    {
      title: 'HTTPS & WordPress setup',
      text: 'A site that is ready the moment the containers start.',
      points: [
        'A self-signed TLS certificate generated with OpenSSL when the Nginx image is built, with all HTTP traffic redirected to HTTPS',
        'WordPress installed and configured by a WP-CLI script: database settings, an admin and an editor account, forced HTTPS for the admin',
        'The script reads the server’s public IP from the EC2 metadata service, so the site URL is right on any new instance',
      ],
    },
  ],

  flow: {
    title: 'From zero to a live site',
    steps: [
      { title: 'Create', text: 'The first playbook creates an EC2 instance on AWS and waits for SSH.' },
      { title: 'Register', text: 'Its public IP is written into the Ansible inventory.' },
      { title: 'Configure', text: 'The second playbook installs Docker and copies the stack to the server.' },
      { title: 'Start', text: 'Docker Compose builds and starts Nginx, WordPress and MariaDB.' },
      { title: 'Live', text: 'WordPress configures itself and the site answers over HTTPS.' },
    ],
  },
};
